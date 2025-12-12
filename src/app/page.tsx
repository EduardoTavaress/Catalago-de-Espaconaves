import Link from "next/link";
import "./globals.css";


export default function Home() {
  return (

    <main>

    <h1>Conheça as Naves do Universo Star Wars</h1>

    <p>
      
    <Link className="btn" href={"/allSpaceships"}>Ver Todas</Link> 

    </p>

    </main>

  );
}
