import { View, Text, Pressable, FlatList, TextInput, Modal, Platform, KeyboardAvoidingView } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { TopBar, EmptyState } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { useAddressBookViewModel } from "../../viewModels/useAddressBookViewModel";
import type { Address } from "../../../shared/models/address";
const FORM_FIELDS: {
    key: keyof Address;
    label: string;
    keyboard?: "default" | "email-address" | "phone-pad";
}[] = [
    { key: "label", label: "Label (e.g. Home)" },
    { key: "fullName", label: "Full name" },
    { key: "phoneNumber", label: "Phone number", keyboard: "phone-pad" },
    { key: "email", label: "Email", keyboard: "email-address" },
    { key: "city", label: "City" },
    { key: "neighborhood", label: "Neighborhood" },
    { key: "street", label: "Street" },
    { key: "building", label: "Building / Apt" },
];
const MODAL_FOOTER_HEIGHT = 88;
export default function AddressBookScreen() {
    const c = useAppTheme();
    const insets = useSafeAreaInsets();
    const { state, actions } = useAddressBookViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Address Book"/>
      <FlatList data={state.addresses} keyExtractor={(item) => item.id} contentContainerStyle={{ padding: 16, gap: 12, flexGrow: 1 }} ListEmptyComponent={<EmptyState icon="location-outline" title="No addresses yet" subtitle="Add a shipping address"/>} renderItem={({ item }) => (<View className="rounded-2xl p-4" style={{
                backgroundColor: c.card,
                borderColor: c.border,
                borderWidth: 1,
            }}>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <Text className="text-base font-bold" style={{ color: c.text }}>
                  {item.label}
                </Text>
                {item.isDefault ? (<View className="rounded-full px-2 py-0.5" style={{ backgroundColor: c.accent }}>
                    <Text className="text-[10px] font-bold" style={{ color: "#1A1A1A" }}>
                      DEFAULT
                    </Text>
                  </View>) : null}
              </View>
              <View className="flex-row gap-3">
                <Pressable onPress={() => actions.openEdit(item)} hitSlop={6}>
                  <Ionicons name="create-outline" size={20} color={c.text}/>
                </Pressable>
                <Pressable onPress={() => actions.deleteAddress(item)} hitSlop={6}>
                  <Ionicons name="trash-outline" size={20} color={c.error}/>
                </Pressable>
              </View>
            </View>
            <Text className="mt-1 text-sm" style={{ color: c.text }}>
              {item.fullName} · {item.phoneNumber}
            </Text>
            <Text className="text-sm" style={{ color: c.textMuted }}>
              {item.building}, {item.street}, {item.neighborhood}, {item.city}
            </Text>
            {!item.isDefault ? (<Pressable onPress={() => actions.setDefault(item.id)} className="mt-2 self-start">
                <Text className="text-xs font-semibold" style={{ color: c.accent }}>
                  Set as default
                </Text>
              </Pressable>) : null}
          </View>)}/>

      <Pressable onPress={actions.openAdd} className="absolute bottom-6 right-6 h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: c.primary }}>
        <Ionicons name="add" size={28} color={c.onPrimary}/>
      </Pressable>

      <Modal visible={state.isOpen} transparent animationType="slide" onRequestClose={actions.closeModal}>
        <KeyboardAvoidingView className="flex-1 justify-end" behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ backgroundColor: "rgba(0,0,0,0.4)" }}>
          <View className="max-h-[85%] rounded-t-3xl p-5" style={{ backgroundColor: c.card }}>
            <View className="mb-3 flex-row items-center justify-between">
              <Text className="text-lg font-bold" style={{ color: c.text }}>
                {state.editing ? "Edit Address" : "Add Address"}
              </Text>
              <Pressable onPress={actions.closeModal} hitSlop={8}>
                <Ionicons name="close" size={24} color={c.text}/>
              </Pressable>
            </View>
            <KeyboardAwareScrollView enableOnAndroid enableAutomaticScroll enableResetScrollToCoords={false} keyboardShouldPersistTaps="handled" extraScrollHeight={Platform.OS === "ios" ? 80 : 100} extraHeight={state.keyboardVisible ? insets.bottom + 16 : MODAL_FOOTER_HEIGHT} contentContainerStyle={{
            gap: 12,
            paddingBottom: state.keyboardVisible
                ? insets.bottom + 120
                : MODAL_FOOTER_HEIGHT,
        }} showsVerticalScrollIndicator={false}>
              {FORM_FIELDS.map((f) => (<View key={f.key}>
                  <TextInput value={String(state.draft[f.key] ?? "")} onChangeText={(t) => actions.updateDraft({ [f.key]: t })} placeholder={f.label} placeholderTextColor={c.textMuted} keyboardType={f.keyboard} className="rounded-2xl border px-4 py-3 text-base" style={{
                borderColor: state.errors[f.key] ? c.error : c.border,
                color: c.text,
                backgroundColor: c.surface,
            }}/>
                  {state.errors[f.key] ? (<Text className="mt-1 text-xs" style={{ color: c.error }}>
                      {state.errors[f.key]}
                    </Text>) : null}
                </View>))}
              <Pressable onPress={() => actions.updateDraft({ isDefault: !state.draft.isDefault })} className="flex-row items-center gap-2 py-1">
                <Ionicons name={state.draft.isDefault ? "checkbox" : "square-outline"} size={22} color={state.draft.isDefault ? c.accent : c.textMuted}/>
                <Text style={{ color: c.text }}>Set as default address</Text>
              </Pressable>
              <Pressable onPress={actions.saveAddress} className="mt-2 items-center rounded-2xl py-4" style={{ backgroundColor: c.primary }}>
                <Text className="text-base font-bold" style={{ color: c.onPrimary }}>
                  Save Address
                </Text>
              </Pressable>
            </KeyboardAwareScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>);
}
