import type {Metadata} from "next";
import Link from "next/link";
import PhotoWithdrawForm from "./PhotoWithdrawForm";
import styles from "../Contribute.module.css";

export const metadata:Metadata={
  title:"Withdraw a Photo | Celebrate The Game",
  description:"Request that Celebrate The Game stop using your contributed photograph.",
  robots:{index:false,follow:false},
};
export const dynamic="force-dynamic";

export default function WithdrawPhotoPage(){
  const enabled=process.env.NEXT_PUBLIC_CTG_PHOTO_WITHDRAW_UI_ENABLED==="1";
  return <main className={styles.page}>
    <div className={styles.shell} style={{paddingTop:48,paddingBottom:80,maxWidth:780}}>
      <p className={styles.eyebrow}>Celebrate The Game</p>
      <h1 className={styles.heroTitle}>Your photograph, your choice.</h1>
      {enabled
        ? <PhotoWithdrawForm/>
        : <p>
            Our online photo-withdrawal service is not active yet.
            For help with any CTG photograph, email
            {" "}<a href="mailto:cheers@celebratethegame.org">
              cheers@celebratethegame.org</a>.
          </p>}
      <p><Link href="/contribute">Return to contributions</Link></p>
    </div>
  </main>;
}
