import {
  AntDesign,
  Entypo,
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  Fontisto,
  Foundation,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
  SimpleLineIcons,
  Zocial,
} from "@expo/vector-icons";
import React from "react";

import { TouchableOpacity, ViewStyle } from "react-native";

const iconPacks = {
  AntDesign,
  Entypo,
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  Fontisto,
  Foundation,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
  SimpleLineIcons,
  Zocial,
  FontAwesome6,
} as const;

export type IconType = keyof typeof iconPacks;

interface IconProps {
  type?: IconType;
  name: string;
  size?: number;
  color?: string;
  style?: ViewStyle;
  onPress?: () => void;
}

const IconComponent: React.FC<IconProps> = ({
  type = "AntDesign",
  name,
  size = 24,
  color = "#000",
  style,
  onPress,
}) => {
  const IconComponent = iconPacks[type];
  return (
    <TouchableOpacity onPress={onPress} disabled={!onPress} style={style}>
      <IconComponent
        name={name as any} // Suppress name TS warning (optional enhancement later)
        size={size}
        color={color}
      />
    </TouchableOpacity>
  );
};

export default IconComponent;
