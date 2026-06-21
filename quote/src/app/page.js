import Image from "next/image";
import styles from "./page.module.css";
import QuoteGenerator from "./QuoteGenerator";

export default function Home() {
  return (
    <main>
      <QuoteGenerator />
      </main>
  );
}
