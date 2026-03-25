"""
AgriGrow AI — MobileNetV2 Transfer Learning Training Script
Dataset: PlantVillage (https://www.kaggle.com/datasets/emmarex/plantdisease)

Usage:
  1. Download PlantVillage dataset and extract to ./data/PlantVillage/
  2. pip install tensorflow scikit-learn matplotlib
  3. python train/train_model.py
"""

import os
import json
import numpy as np

# Guard imports for environments without TensorFlow
try:
    import tensorflow as tf
    from tensorflow.keras.applications import MobileNetV2
    from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
    from tensorflow.keras.models import Model
    from tensorflow.keras.preprocessing.image import ImageDataGenerator
    from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint, ReduceLROnPlateau
    from sklearn.metrics import classification_report
    TF_AVAILABLE = True
except ImportError:
    print("TensorFlow not installed. Run: pip install tensorflow")
    TF_AVAILABLE = False


# ─── CONFIG ──────────────────────────────────────────────────────────────────
DATA_DIR      = './data/PlantVillage'
MODEL_SAVE    = './models/plant_disease_model.keras'
TFLITE_SAVE   = './models/plant_disease_model.tflite'
CLASS_MAP_FILE = './models/class_names.json'

IMG_SIZE      = (224, 224)
BATCH_SIZE    = 32
EPOCHS_HEAD   = 5     # Train only the head first
EPOCHS_FINETUNE = 10  # Fine-tune top layers of MobileNetV2
LEARNING_RATE = 1e-4
# ─────────────────────────────────────────────────────────────────────────────


def build_model(num_classes):
    """MobileNetV2 + custom classification head."""
    base = MobileNetV2(input_shape=(*IMG_SIZE, 3), include_top=False, weights='imagenet')
    base.trainable = False  # Freeze base initially

    x = base.output
    x = GlobalAveragePooling2D()(x)
    x = Dropout(0.3)(x)
    x = Dense(256, activation='relu')(x)
    x = Dropout(0.2)(x)
    outputs = Dense(num_classes, activation='softmax')(x)

    return Model(inputs=base.input, outputs=outputs), base


def get_data_generators():
    train_gen = ImageDataGenerator(
        rescale=1./255,
        rotation_range=30,
        width_shift_range=0.2,
        height_shift_range=0.2,
        shear_range=0.1,
        zoom_range=0.2,
        horizontal_flip=True,
        brightness_range=[0.7, 1.3],  # Handle lighting variation in field photos
        validation_split=0.2
    )
    val_gen = ImageDataGenerator(rescale=1./255, validation_split=0.2)

    train_data = train_gen.flow_from_directory(
        DATA_DIR, target_size=IMG_SIZE, batch_size=BATCH_SIZE,
        class_mode='categorical', subset='training', seed=42
    )
    val_data = val_gen.flow_from_directory(
        DATA_DIR, target_size=IMG_SIZE, batch_size=BATCH_SIZE,
        class_mode='categorical', subset='validation', seed=42
    )
    return train_data, val_data


def train():
    if not TF_AVAILABLE:
        print("Install TensorFlow first: pip install tensorflow")
        return

    if not os.path.exists(DATA_DIR):
        print(f"Dataset not found at {DATA_DIR}")
        print("Download PlantVillage from: https://www.kaggle.com/datasets/emmarex/plantdisease")
        return

    os.makedirs('./models', exist_ok=True)

    print("📦 Loading datasets...")
    train_data, val_data = get_data_generators()
    num_classes = len(train_data.class_indices)
    class_names = {v: k for k, v in train_data.class_indices.items()}

    # Save class map
    with open(CLASS_MAP_FILE, 'w') as f:
        json.dump(class_names, f)
    print(f"✅ {num_classes} classes found.")

    print("🏗️  Building MobileNetV2 model...")
    model, base_model = build_model(num_classes)
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=LEARNING_RATE),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    model.summary()

    callbacks = [
        EarlyStopping(monitor='val_accuracy', patience=3, restore_best_weights=True),
        ModelCheckpoint(MODEL_SAVE, save_best_only=True, monitor='val_accuracy'),
        ReduceLROnPlateau(monitor='val_loss', factor=0.5, patience=2, min_lr=1e-6),
    ]

    # Phase 1: Train head only
    print(f"\n🔵 Phase 1: Training classification head ({EPOCHS_HEAD} epochs)...")
    model.fit(train_data, validation_data=val_data, epochs=EPOCHS_HEAD, callbacks=callbacks)

    # Phase 2: Unfreeze top 30 layers of MobileNetV2 for fine-tuning
    print(f"\n🟢 Phase 2: Fine-tuning top layers ({EPOCHS_FINETUNE} epochs)...")
    base_model.trainable = True
    for layer in base_model.layers[:-30]:
        layer.trainable = False

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=LEARNING_RATE / 10),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    model.fit(train_data, validation_data=val_data, epochs=EPOCHS_FINETUNE, callbacks=callbacks)

    # Evaluate
    print("\n📊 Evaluating...")
    loss, acc = model.evaluate(val_data)
    print(f"Final Validation Accuracy: {acc * 100:.2f}%")

    # Export to TFLite for edge/offline use
    print("\n📦 Exporting to TFLite...")
    converter = tf.lite.TFLiteConverter.from_keras_model(model)
    converter.optimizations = [tf.lite.Optimize.DEFAULT]  # Post-training quantization
    tflite_model = converter.convert()
    with open(TFLITE_SAVE, 'wb') as f:
        f.write(tflite_model)
    print(f"✅ TFLite model saved to {TFLITE_SAVE}")
    print(f"✅ Keras model saved to {MODEL_SAVE}")
    print(f"✅ Class map saved to {CLASS_MAP_FILE}")
    print("\n🎉 Training complete! The model is ready for deployment.")


if __name__ == '__main__':
    train()
