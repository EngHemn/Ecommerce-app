import { View, Text, Pressable } from "react-native";
import { useAppTheme } from "../theme/useAppTheme";
export function SectionHeader({ title, onViewAll, }: {
    title: string;
    onViewAll?: () => void;
}) {
    const c = useAppTheme();
    return (<View className="flex-row items-center justify-between px-4">
      <Text className="text-lg font-bold" style={{ color: c.text }}>
        {title}
      </Text>
      {onViewAll ? (<Pressable onPress={onViewAll} hitSlop={8}>
          <Text className="text-sm font-semibold" style={{ color: c.accent }}>
            View All
          </Text>
        </Pressable>) : null}
    </View>);
}
