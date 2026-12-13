import { Responsive } from "@/components/Responsive";
import SqShopItemM from "@/screens/SqShopItemM";
import SqShopItemD from "@/screens/SqShopItemD";

export default function Page() {
  return <Responsive m={<SqShopItemM />} d={<SqShopItemD />} />;
}
