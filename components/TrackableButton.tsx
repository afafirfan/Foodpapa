import React from 'react';
import { TouchableOpacity, TouchableOpacityProps, GestureResponderEvent } from 'react-native';
import { useTracking } from '../app/TrackingContext';

interface TrackableButtonProps extends TouchableOpacityProps {
  elementId: string;
  elementLabel: string;
  screenName?: string;
  metadata?: any;
}

export const TrackableButton: React.FC<TrackableButtonProps> = ({
  elementId,
  elementLabel,
  screenName,
  metadata,
  onPress,
  children,
  ...props
}) => {
  const { trackClick } = useTracking();

  const handlePress = (event: GestureResponderEvent) => {
    const { locationX, locationY } = event.nativeEvent;
    if (screenName) {
      trackClick(elementId, elementLabel, screenName, locationX, locationY, metadata);
    } else {
      // For simplified tracking without screenName
      trackClick(elementId, elementLabel, metadata);
    }
    
    if (onPress) {
      onPress(event);
    }
  };

  return (
    <TouchableOpacity {...props} onPress={handlePress}>
      {children}
    </TouchableOpacity>
  );
};
