import "./styles.css";
import React, { useEffect, useState } from "react";
import axios from "axios";

type CountMap = Record<string, number>;

export default function App() {
  const [data, setData] = useState<string[]>([]);
  const [counts, setCounts] = useState<CountMap>({});

  useEffect(() => {
    const baseUrl =
      "https://www.random.org/strings/?num=10&len=32&upperalpha=on&unique=off&format=plain";
    const fetchData = async () => {
      try {
        // random.org mengembalikan teks biasa (plain text)
        const res = await axios.get<string>(baseUrl, { responseType: "text" });
        // pecah per baris, hilangkan spasi, buang baris kosong
        const rows = res.data
          .split(/\r?\n/)
          .map((l) => l.replace(/\s/g, ""))
          .filter(Boolean);
        setData(rows);
      } catch (error) {
        console.error("Fetching data failed:", error);
      }
    };
    fetchData(); // <- DIPANGGIL
  }, []);

  useEffect(() => {
    if (data.length === 0) return;

    const allChars = data.join("");
    const map: CountMap = {};

    for (let char of allChars) {
      char = char.toUpperCase();
      if (char >= "A" && char <= "Z") {
        // increment counter yang benar
        map[char] = (map[char] ?? 0) + 1;
      }
    }

    // urut A-Z
    const sorted = Object.entries(map).sort(([a], [b]) =>
      a.localeCompare(b)
    );
    setCounts(Object.fromEntries(sorted) as CountMap);
  }, [data]);

  return (
    <div className="App">
      <h1>Hello Purwadhika Student !</h1>
      <ol style={{ textAlign: "left" }}>
        <li>Fetch a random strings from API</li>
        <li>Convert fetch result to an array of string</li>
        <li>Count the total letters for each alphabet</li>
        <li>Print the result</li>
        <li>[BONUS] Change color to red for every even row</li>
      </ol>

      <div>
        <div>Result :</div>
        {Object.entries(counts).map(([letter, total], idx) => (
          <div
            key={letter}
            style={{ color: idx % 2 === 1 ? "red" : "black" }} // baris genap → merah
          >
            {letter} → {total}
          </div>
        ))}
      </div>
    </div>
  );
}
