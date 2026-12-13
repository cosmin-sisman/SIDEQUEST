import { Responsive } from "@/components/Responsive";
import SqShopM from "@/screens/SqShopM";
import SqShopD from "@/screens/SqShopD";

export default function Page() {
  return <Responsive m={<SqShopM />} d={<SqShopD />} />;
}
