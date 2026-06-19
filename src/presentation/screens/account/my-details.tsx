import { View, Text, TextInput, Pressable, Platform } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { TopBar } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { useMyDetailsViewModel } from "../../viewModels/useMyDetailsViewModel";
import type { UserProfile } from "../../../shared/models/userProfile";
const FORM_FIELDS: {
    key: keyof UserProfile;
    label: string;
    keyboard?: "default" | "email-address" | "phone-pad";
}[] = [
    { key: "fullName", label: "Full name" },
    { key: "email", label: "Email", keyboard: "email-address" },
    { key: "phoneNumber", label: "Phone number", keyboard: "phone-pad" },
    { key: "dateOfBirth", label: "Date of birth" },
    { key: "gender", label: "Gender" },
];
export default function MyDetailsScreen() {
    const c = useAppTheme();
    const insets = useSafeAreaInsets();
    const { state, actions } = useMyDetailsViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="My Details"/>
      <KeyboardAwareScrollView enableOnAndroid enableAutomaticScroll keyboardShouldPersistTaps="handled" extraScrollHeight={Platform.OS === "ios" ? 24 : 48} contentContainerStyle={{
            padding: 16,
            paddingBottom: insets.bottom + 24,
            gap: 12,
        }} showsVerticalScrollIndicator={false}>
        <Text className="mb-1 text-sm" style={{ color: c.textMuted }}>
          Update your personal information below.
        </Text>

        {FORM_FIELDS.map((f) => (<View key={f.key}>
            <Text className="mb-1.5 text-xs font-semibold uppercase tracking-wide" style={{ color: c.textMuted }}>
              {f.label}
            </Text>
            <TextInput value={state.profile[f.key]} onChangeText={(t) => actions.updateProfile({ [f.key]: t })} placeholder={f.label} placeholderTextColor={c.textMuted} keyboardType={f.keyboard} className="rounded-2xl border px-4 py-3 text-base" style={{
                borderColor: c.border,
                color: c.text,
                backgroundColor: c.surface,
            }}/>
          </View>))}

        <Pressable onPress={actions.saveProfile} className="mt-4 items-center rounded-2xl py-4" style={{ backgroundColor: c.primary }}>
          <Text className="text-base font-bold" style={{ color: c.onPrimary }}>
            {state.saved ? "Saved!" : "Save Changes"}
          </Text>
        </Pressable>
      </KeyboardAwareScrollView>
    </SafeAreaView>);
}
