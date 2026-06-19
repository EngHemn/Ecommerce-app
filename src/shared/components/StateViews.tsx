import { View, Text, ActivityIndicator, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../theme/useAppTheme";
export function LoadingIndicator({ label }: {
    label?: string;
}) {
    const c = useAppTheme();
    return (<View className="flex-1 items-center justify-center py-12">
      <ActivityIndicator size="large" color={c.accent}/>
      {label ? (<Text className="mt-3 text-sm" style={{ color: c.textMuted }}>
          {label}
        </Text>) : null}
    </View>);
}
export function ErrorState({ message, onRetry, }: {
    message: string;
    onRetry?: () => void;
}) {
    const c = useAppTheme();
    return (<View className="flex-1 items-center justify-center px-8 py-12">
      <Ionicons name="cloud-offline-outline" size={48} color={c.textMuted}/>
      <Text className="mt-4 text-center text-base font-medium" style={{ color: c.text }}>
        {message}
      </Text>
      {onRetry ? (<Pressable onPress={onRetry} className="mt-5 rounded-full px-6 py-3" style={{ backgroundColor: c.primary }}>
          <Text className="font-semibold" style={{ color: c.onPrimary }}>
            Try Again
          </Text>
        </Pressable>) : null}
    </View>);
}
export function EmptyState({ icon = "file-tray-outline", title, subtitle, }: {
    icon?: keyof typeof Ionicons.glyphMap;
    title: string;
    subtitle?: string;
}) {
    const c = useAppTheme();
    return (<View className="flex-1 items-center justify-center px-8 py-12">
      <Ionicons name={icon} size={56} color={c.textMuted}/>
      <Text className="mt-4 text-lg font-semibold" style={{ color: c.text }}>
        {title}
      </Text>
      {subtitle ? (<Text className="mt-1 text-center text-sm" style={{ color: c.textMuted }}>
          {subtitle}
        </Text>) : null}
    </View>);
}
