import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { height } = Dimensions.get('window');

interface VoiceModalProps {
  visible: boolean;
  state: 'listening' | 'confirming' | 'idle';
  foundItem: any;
  recognizedText: string;
  onClose: () => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export const VoiceModal: React.FC<VoiceModalProps> = ({
  visible,
  state,
  foundItem,
  recognizedText,
  onClose,
  onConfirm,
  onCancel,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity
          style={styles.overlayTouchable}
          onPress={onClose}
          activeOpacity={1}
        />
        <View style={styles.card}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Ionicons name="close" size={24} color="#6c757d" />
          </TouchableOpacity>

          <Ionicons
            name={state === 'listening' ? 'mic' : 'checkmark-circle'}
            size={50}
            color={state === 'listening' ? '#e74c3c' : '#27ae60'}
          />

          <Text style={styles.statusText}>
            {state === 'listening'
              ? 'Listening...'
              : foundItem
              ? `${foundItem.name}`
              : 'Processing...'}
          </Text>

          {state === 'listening' && (
            <Text style={styles.hint}>Say item name like "Biryani" or "Pizza"</Text>
          )}

          {state === 'confirming' && foundItem && (
            <>
              <Text style={styles.details}>
                {foundItem.restaurant}
              </Text>
              <Text style={styles.price}>Rs.{foundItem.price}</Text>
              <View style={styles.buttonGroup}>
                <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm}>
                  <Text style={styles.confirmText}>Confirm</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          {recognizedText && state === 'listening' && (
            <Text style={styles.recognized}>You said: {recognizedText}</Text>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayTouchable: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginHorizontal: 30,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  closeBtn: {
    position: 'absolute',
    top: 15,
    right: 15,
    padding: 5,
  },
  statusText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 15,
    textAlign: 'center',
  },
  hint: {
    fontSize: 12,
    color: '#95a5a6',
    marginTop: 10,
    fontStyle: 'italic',
  },
  details: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 10,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
    marginTop: 8,
  },
  recognized: {
    fontSize: 13,
    color: '#6c757d',
    marginTop: 12,
    fontStyle: 'italic',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
    width: '100%',
  },
  confirmBtn: {
    flex: 1,
    backgroundColor: '#27ae60',
    paddingVertical: 12,
    borderRadius: 10,
  },
  confirmText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#e9ecef',
    paddingVertical: 12,
    borderRadius: 10,
  },
  cancelText: {
    color: '#e74c3c',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
