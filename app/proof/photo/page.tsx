import { Responsive } from "@/components/Responsive";
import SqPPhotoM from "@/screens/SqPPhotoM";
import SqPPhotoD from "@/screens/SqPPhotoD";

export default function Page() {
  return <Responsive m={<SqPPhotoM />} d={<SqPPhotoD />} />;
}
