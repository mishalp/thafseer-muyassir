const fs = require("fs/promises");
const { parse } = require("csv-parse/sync");

const files = [
  // "/home/mishal/Downloads/tafseer_csv/4.csv",
  // "/home/mishal/Downloads/tafseer_csv/6.csv",
  // "/home/mishal/Downloads/tafseer_csv/7.csv",
  // "/home/mishal/Downloads/tafseer_csv/8.csv",
  // "/home/mishal/Downloads/tafseer_csv/9.csv",
  // "/home/mishal/Downloads/tafseer_csv/10.csv",
  "/home/mishal/Downloads/tafseer_csv/30.csv",
];

const db = {};
const text = "30.json";
let count = 78
const juz_30 = [];
const records = [];
(async () => {
  for (const file of files) {
    const content = await fs.readFile(file);
    records.push(...parse(content, { columns: true }));
  }
  // console.log(records)
  let surah = "Al imran";
  db[surah] = {};
  let verse = "";
  let col = "";
  let headings = [
    "الآية رقم",
    "معاني المفردات",
    "المختصر في التفسير",
    "من فوائد الآيات",
    "مَّقَاصِدِ السُّورَةِ",
    "سورة",
    "مدنية",
    "مكية",
    "التَّفْسِيرُ",
  ];

  for (const [key, record] of records.entries(0)) {
    const value = record["Source"]
      .toString()
      .replace(/[\n\r\t]/g, "")
      .trim();
    if (db[surah]) {
      if (value.includes(headings[0])) {
        col = "ayat";
        verse = value;
        if (!db[surah]["ayats"]) {
          db[surah]["ayats"] = [];
        }
      } else if (value.includes(headings[1])) {
        col = "words";
      } else if (value.includes(headings[2])) {
        col = "tafseer";
      } else if (value.includes(headings[3])) {
        col = "fawaid";
      } else if (value.includes(headings[4])) {
        col = "maqasid";
      } else if (value.split(" ")[0] == headings[5]) {
        surah = value;
        db[surah] = {
          surahNo: count,
          name: surah
        };
        count++
      } else if (value == headings[6] || value == headings[7]) {
        db[surah] = {
          ...db[surah],
          place: value,
        };
      } else if (value.includes(headings[8])) {
        continue;
      } else {
        if (col === "maqasid") {
          db[surah] = {
            ...db[surah],
            [col]: {
              ar: value,
              ml: record["مراجعة شرعية واعتماد - Target"].replace(
                /[\n\r\t]/g,
                ""
              ),
            },
          };
        } else if (col === "ayat") {
          db[surah]["ayats"].push({
            verse: verse,
            [col]: {
              ar: value,
              ml: record["مراجعة شرعية واعتماد - Target"].replace(
                /[\n\r\t]/g,
                ""
              ),
            },
          });
        } else {
          db[surah]["ayats"] = db[surah]["ayats"].map((item, index) => {
            if (item.verse == verse) {
              return {
                ...item,
                [col]: [
                  ...(db[surah]["ayats"][index][col] || []),
                  {
                    ar: value,
                    ml: record["مراجعة شرعية واعتماد - Target"].replace(
                      /[\n\r\t]/g,
                      ""
                    ),
                  },
                ],
              };
            } else return item;
          });
        }
      }
    } else {
    }
  }
  // console.log(db);
  for (let surah in db) {
    juz_30.push({
      name: surah,
      ...db[surah],
    });
  }
  // fs.appendFile("juz/30.js", `module.exports.juz_30 = ${JSON.stringify(db)}`)
  // for(let surah in db){
  //   if(db[surah].surahNo){
  //     const file = await fs.open(`surahs/${db[surah].surahNo}.js`, 'w')
  //     await file.write(`module.exports.surah_${db[surah].surahNo} = ${JSON.stringify(db[surah])}`)
  //   }
  // }
})();
