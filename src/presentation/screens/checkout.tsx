import { View, Text, TextInput, Pressable, Modal, Platform } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { TopBar, EmptyState } from "../../shared/components/index";
import { useAppTheme } from "../../shared/theme/useAppTheme";
import { useCheckoutViewModel } from "../viewModels/useCheckoutViewModel";
import { formatPrice } from "../../shared/utils/format";
import type { CheckoutDraft, Address } from "../../shared/models/address";
const FIELDS: {
    name: keyof CheckoutDraft;
    label: string;
    placeholder: string;
    keyboard?: "default" | "email-address" | "phone-pad";
}[] = [
    { name: "fullName", label: "Full name", placeholder: "Jane Doe" },
    {
        name: "phoneNumber",
        label: "Phone number",
        placeholder: "0123456789",
        keyboard: "phone-pad",
    },
    {
        name: "email",
        label: "Email",
        placeholder: "you@example.com",
        keyboard: "email-address",
    },
    { name: "city", label: "City", placeholder: "City" },
    { name: "neighborhood", label: "Neighborhood", placeholder: "Neighborhood" },
    { name: "street", label: "Street", placeholder: "Street" },
    { name: "building", label: "Building", placeholder: "Building / Apt" },
];
const FOOTER_HEIGHT = 140;
export default function CheckoutScreen() {
    const c = useAppTheme();
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { state, actions } = useCheckoutViewModel();
    const [pickerOpen, setPickerOpen] = useState(false);
    const { control, handleSubmit, reset, formState: { errors }, } = useForm<CheckoutDraft>({
        resolver: zodResolver(state.checkoutSchema),
        defaultValues: {
            fullName: "",
            phoneNumber: "",
            email: state.userEmail,
            city: "",
            neighborhood: "",
            street: "",
            building: "",
        },
    });
    const applyAddress = (a: Address) => {
        reset({
            fullName: a.fullName,
            phoneNumber: a.phoneNumber,
            email: a.email,
            city: a.city,
            neighborhood: a.neighborhood,
            street: a.street,
            building: a.building,
        });
        setPickerOpen(false);
    };
    const onConfirm = (draft: CheckoutDraft) => {
        const order = actions.buildOrder(draft);
        actions.submitOrder(order, {
            onSuccess: () => router.replace("/order-success"),
        });
    };
    if (state.items.length === 0) {
        return (<SafeAreaView className="flex-1" style={{ backgroundColor: c.background }}>
        <TopBar title="Checkout" showCart={false}/>
        <EmptyState icon="cart-outline" title="Your cart is empty"/>
      </SafeAreaView>);
    }
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Checkout" showCart={false}/>
      <KeyboardAwareScrollView enableOnAndroid enableAutomaticScroll keyboardShouldPersistTaps="handled" extraScrollHeight={Platform.OS === "ios" ? 24 : 48} extraHeight={state.keyboardVisible ? insets.bottom + 16 : FOOTER_HEIGHT} contentContainerStyle={{
            padding: 16,
            paddingBottom: state.keyboardVisible
                ? insets.bottom + 24
                : FOOTER_HEIGHT,
        }} showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between">
          <Text className="text-base font-bold" style={{ color: c.text }}>
            Shipping Address
          </Text>
          {state.addresses.length > 0 ? (<Pressable onPress={() => setPickerOpen(true)} className="flex-row items-center gap-1">
              <Ionicons name="bookmark-outline" size={16} color={c.accent}/>
              <Text className="text-sm font-semibold" style={{ color: c.accent }}>
                Use saved
              </Text>
            </Pressable>) : null}
        </View>

        <View className="mt-3 gap-4">
          {FIELDS.map((f) => (<View key={f.name}>
              <Text className="mb-1 text-xs font-semibold" style={{ color: c.textMuted }}>
                {f.label}
              </Text>
              <Controller control={control} name={f.name} render={({ field: { value, onChange, onBlur } }) => (<TextInput value={value} onChangeText={onChange} onBlur={onBlur} placeholder={f.placeholder} placeholderTextColor={c.textMuted} keyboardType={f.keyboard ?? "default"} autoCapitalize={f.keyboard === "email-address" ? "none" : "sentences"} returnKeyType={f.name === "building" ? "done" : "next"} blurOnSubmit={f.name === "building"} className="rounded-2xl border px-4 py-3 text-base" style={{
                    borderColor: errors[f.name] ? c.error : c.border,
                    color: c.text,
                    backgroundColor: c.surface,
                }}/>)}/>
              {errors[f.name] ? (<Text className="mt-1 text-xs" style={{ color: c.error }}>
                  {errors[f.name]?.message as string}
                </Text>) : null}
            </View>))}
        </View>

        <Text className="mt-6 text-base font-bold" style={{ color: c.text }}>
          Payment Method
        </Text>
        <View className="mt-3 flex-row items-center gap-3 rounded-2xl p-4" style={{
            backgroundColor: c.surface,
            borderColor: c.accent,
            borderWidth: 1,
        }}>
          <Ionicons name="cash-outline" size={24} color={c.text}/>
          <Text className="flex-1 text-base font-medium" style={{ color: c.text }}>
            Cash on Delivery
          </Text>
          <Ionicons name="checkmark-circle" size={22} color={c.success}/>
        </View>
      </KeyboardAwareScrollView>

      {!state.keyboardVisible ? (<View className="absolute bottom-0 left-0 right-0 px-4 pb-6 pt-4" style={{
                backgroundColor: c.card,
                borderTopColor: c.border,
                borderTopWidth: 1,
                paddingBottom: Math.max(insets.bottom, 24),
            }}>
          <View className="mb-3 flex-row items-center justify-between">
            <Text className="text-sm" style={{ color: c.textMuted }}>
              Total
            </Text>
            <Text className="text-xl font-extrabold" style={{ color: c.text }}>
              {formatPrice(state.total)}
            </Text>
          </View>
          <Pressable onPress={handleSubmit(onConfirm)} disabled={state.isSubmitting} className="items-center rounded-2xl py-4" style={{
                backgroundColor: c.primary,
                opacity: state.isSubmitting ? 0.6 : 1,
            }}>
            <Text className="text-base font-bold" style={{ color: c.onPrimary }}>
              {state.isSubmitting ? "Placing order…" : "Confirm Order"}
            </Text>
          </Pressable>
        </View>) : null}

      <Modal visible={pickerOpen} transparent animationType="slide" onRequestClose={() => setPickerOpen(false)}>
        <Pressable className="flex-1 justify-end" style={{ backgroundColor: "rgba(0,0,0,0.4)" }} onPress={() => setPickerOpen(false)}>
          <Pressable className="rounded-t-3xl p-5" style={{ backgroundColor: c.card }}>
            <Text className="mb-3 text-lg font-bold" style={{ color: c.text }}>
              Saved Addresses
            </Text>
            {state.addresses.map((a) => (<Pressable key={a.id} onPress={() => applyAddress(a)} className="mb-2 rounded-2xl p-4" style={{
                backgroundColor: c.surface,
                borderColor: c.border,
                borderWidth: 1,
            }}>
                <Text className="font-semibold" style={{ color: c.text }}>
                  {a.label} · {a.fullName}
                </Text>
                <Text className="text-sm" style={{ color: c.textMuted }}>
                  {a.street}, {a.neighborhood}, {a.city}
                </Text>
              </Pressable>))}
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>);
}
