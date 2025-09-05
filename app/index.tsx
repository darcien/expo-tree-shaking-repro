// import { ClientSideTrees } from "@/components/trees";
// import { Trees } from "lucide-react-native";
import { TestSvgComponent } from "@/components/svg";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* <ClientSideTrees /> */}
      {/* <Trees size={48} /> */}
      <TestSvgComponent />
      <Text>Is the tree shaking yet?</Text>
    </View>
  );
}
