import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { children } from "react";

export default function CustomeKeyboardView({ children }) {
  //  console.log(children);
  return (
    <KeyboardAvoidingView behavior={"height"} className="flex-1">
      <ScrollView
        style={{ flex: 1 }}
        bounces={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={false}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
// --> KeyboardAvoidingView ka kaam hota hai:  ab keyboard open hota hai, to yeh automatically screen ko upar adjust kar deta hai taake jo field tumne click ki hoti hai (jaise password), woh visible rahe aur screen ke bahar na jaaye.
// ScrollView wrap karta hai taake agar fields zyada ho jaayein to scroll ho sakein
// bounces={false} ka matlab: scroll karne par screen bounce na ho (iOS style)
// children render karega andar kea (form fields, button etc.)
