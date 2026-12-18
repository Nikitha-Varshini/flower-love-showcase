
import React, { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

const translations = [
  ["English", "I love you"],
  ["Tamil", "நான் உன்னை காதலிக்கிறேன்"],
  ["Spanish", "Te quiero"],
  ["French", "Je t'aime"],
  ["German", "Ich liebe dich"],
  ["Italian", "Ti amo"],
  ["Portuguese", "Eu te amo"],
  ["Japanese", "愛してる"],
  ["Korean", "사랑해"],
  ["Chinese (Simplified)", "我爱你"],
  ["Arabic", "أحبك"],
  ["Hindi", "मैं तुमसे प्यार करता हूँ"],
  ["Bengali", "আমি তোমাকে ভালোবাসি"],
  ["Telugu", "నేను నిన్ను ప్రేమిస్తున్నాను"],
  ["Malayalam", "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു"],
  ["Kannada", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ"],
  ["Russian", "Я тебя люблю"],
  ["Greek", "Σ' αγαπώ"],
  ["Turkish", "Seni seviyorum"],
  ["Swahili", "Nakupenda"],
  ["Dutch", "Ik hou van jou"],
  ["Swedish", "Jag älskar dig"],
  ["Thai", "ฉันรักคุณ"],
  ["Vietnamese", "Anh yêu em"],
  ["Ukrainian", "Я тебе кохаю"],
  ["Persian", "دوستت دارم"],
  ["Nepali", "म तिमीलाई माया गर्छु"],
  ["Filipino", "Mahal kita"],
  ["Polish", "Kocham cię"],
  ["Romanian", "Te iubesc"],
  ["Hebrew", "אני אוהב אותך"],
  ["Urdu", "میں تم سے محبت کرتا ہوں"],
  ["Gujarati", "હું તને પ્રેમ કરું છું"],
  ["Marathi", "मी तुझ्यावर प्रेम करतो"],
  ["Punjabi", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ"],
  ["Odia", "ମୁଁ ତୁମକୁ ଭଲ ପାଏ"],
  ["Assamese", "মই তোমাক ভাল পাওঁ"],
  ["Sinhala", "මම ඔයාට ආදරෙයි"],
  ["Burmese", "မင်းကိုချစ်တယ်"],
  ["Khmer", "ខ្ញុំស្រឡាញ់អ្នក"],
  ["Lao", "ຂ້ອຍຮັກເຈົ້າ"],
  ["Indonesian", "Aku cinta kamu"],
  ["Malay", "Saya sayang awak"],
  ["Javanese", "Aku tresna karo kowe"],
  ["Sundanese", "Abdi bogoh ka anjeun"],
  ["Mongolian", "Би чамд хайртай"],
  ["Kazakh", "Мен сені жақсы көремін"],
  ["Uzbek", "Men seni sevaman"],
  ["Kyrgyz", "Мен сени сүйөм"],
  ["Azerbaijani", "Mən səni sevirəm"],
  ["Armenian", "Ես քեզ սիրում եմ"],
  ["Georgian", "მიყვარხარ"],
  ["Albanian", "Të dua"],
  ["Serbian", "Волим те"],
  ["Croatian", "Volim te"],
  ["Bosnian", "Volim te"],
  ["Bulgarian", "Обичам те"],
  ["Czech", "Miluji tě"],
  ["Slovak", "Ľúbim ťa"],
  ["Slovenian", "Ljubim te"],
  ["Hungarian", "Szeretlek"],
  ["Finnish", "Rakastan sinua"],
  ["Norwegian", "Jeg elsker deg"],
  ["Danish", "Jeg elsker dig"],
  ["Icelandic", "Ég elska þig"],
  ["Irish", "Tá grá agam duit"],
  ["Welsh", "Rwy'n dy garu di"],
  ["Scottish Gaelic", "Tha gaol agam ort"],
  ["Basque", "Maite zaitut"],
  ["Catalan", "T'estimo"],
  ["Galician", "Quérote"],
  ["Latin", "Te amo"],
  ["Esperanto", "Mi amas vin"],
  ["Haitian Creole", "Mwen renmen ou"],
  ["Jamaican Patois", "Mi luv yuh"],
  ["Afrikaans", "Ek is lief vir jou"],
  ["Amharic", "እወድሃለሁ"],
  ["Somali", "Waan ku jeclahay"],
  ["Hausa", "Ina son ka"],
  ["Yoruba", "Mo nifẹ rẹ"],
  ["Igbo", "A hụrụ m gị n'anya"],
  ["Zulu", "Ngiyakuthanda"],
  ["Xhosa", "Ndiyakuthanda"],
  ["Shona", "Ndinokuda"],
  ["Sesotho", "Ke a u rata"],
  ["Kinyarwanda", "Ndagukunda"],
  ["Malagasy", "Tiako ianao"],
  ["Chichewa", "Ndimakukonda"],
  ["Luganda", "Nkwagala"],
  ["Wolof", "Dama la bëgg"],
  ["Yiddish", "איך האָב דיך ליב"],
  ["Pashto", "زه تا سره مینه لرم"],
  ["Kurdish (Kurmanji)", "Ez ji te hez dikim"],
  ["Kurdish (Sorani)", "خۆشم دەوێیت"],
  ["Tajik", "Ман туро дӯст медорам"],
  ["Turkmen", "Men seni söýýärin"],
  ["Tatar", "Мин сине яратам"],
  ["Uyghur", "مەن سېنى سۆيىمەن"],
  ["Tibetan", "ང་ཁྱེད་རང་ལ་དགའ་པོ་ཡོད"],
  ["Hawaiian", "Aloha au iā ʻoe"],
  ["Māori", "Aroha ahau ki a koe"],
  ["Samoan", "Ou te alofa ia te oe"],
  ["Tongan", "ʻOku ou ʻofa atu kiate koe"],
  ["Fijian", "Au domoni iko"],
  ["Tahitian", "Ua here vau ia oe"],
  ["Greenlandic", "Asavakkit"],
  ["Quechua", "Kuyayki"],
  ["Guarani", "Rohayhu"],
  ["Nahuatl", "Nimitztlazohtla"],
  ["Inuktitut", "ᓇᒡᓕᒋᕙᒋᑦ"],
  ["Luxembourgish", "Ech hunn dech gär"],
  ["Maltese", "Inħobbok"],
  ["Macedonian", "Те сакам"],
  ["Lithuanian", "Aš tave myliu"],
  ["Latvian", "Es tevi mīlu"],
  ["Estonian", "Ma armastan sind"],
  ["Frisian", "Ik hâld fan dy"],
  ["Corsican", "Ti tengu caru"],
  ["Sardinian", "T'amo"],
  ["Breton", "Me az kar"],
  ["Hmong", "Kuv hlub koj"],
  ["Cantonese", "我愛你"],
  ["Twi", "Me dɔ wo"],
  ["Oromo", "Sin jaalladha"],
  ["Sanskrit", "त्वां स्नेहयामि"]
];

function makePetalGeometry(length = 1.55, width = 0.72, bend = 0.28) {
  const rows = 28;
  const cols = 20;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= rows; i++) {
    const t = i / rows;
    const w = Math.sin(Math.PI * t) ** 0.72 * width;

    for (let j = 0; j <= cols; j++) {
      const s = (j / cols) * 2 - 1;
      const x = s * w;
      const y = t * length;
      const z =
        bend * Math.sin(Math.PI * t) +
        0.24 * (s * s) * Math.sin(Math.PI * t);

      positions.push(x, y, z);
      uvs.push(j / cols, t);
    }
  }

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const a = i * (cols + 1) + j;
      const b = a + cols + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();

  return g;
}

function makeTextTexture(color = "#e88ab9") {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;

  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#39152c";
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.fillStyle = color;
  ctx.font = "bold 13px Georgia";
  ctx.globalAlpha = 0.92;

  const words = translations.map((item) => item[1]);

  for (let y = 14; y < 1024; y += 20) {
    let x = -((y * 7) % 110);

    while (x < 1024) {
      const word =
        words[(Math.floor(x / 70) + Math.floor(y / 20)) % words.length];

      ctx.fillText(word, x, y);
      x += 90 + (y % 3) * 12;
    }
  }

  return new THREE.CanvasTexture(canvas);
}

function Petal({ angle, layer, texture }) {
  const geometry = useMemo(
    () => makePetalGeometry(1.42, 0.69, 0.2),
    []
  );

  const rotation = [0.18 + layer * 0.1, 0, angle];
  const radius = layer === 0 ? 0.12 : 0.16;

  return (
    <mesh
      geometry={geometry}
      position={[
        Math.sin(angle) * radius,
        layer * 0.12,
        Math.cos(angle) * radius
      ]}
      rotation={rotation}
      scale={[1 - layer * 0.12, 1 - layer * 0.08, 1]}
    >
      <meshStandardMaterial
        map={texture}
        color={layer === 0 ? "#f1a0c7" : "#d86b9f"}
        roughness={0.78}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Leaf({ angle }) {
  const geometry = useMemo(
    () => makePetalGeometry(0.85, 0.32, 0.05),
    []
  );

  return (
    <mesh
      geometry={geometry}
      position={[0, -1.2, 0]}
      rotation={[0.1, 0, angle]}
      scale={[0.72, 0.72, 0.7]}
    >
      <meshStandardMaterial
        color="#39734e"
        roughness={0.9}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Flower() {
  const texture = useMemo(() => makeTextTexture(), []);
  const petals = [];

  for (let layer = 0; layer < 3; layer++) {
    const count = layer === 0 ? 9 : 11;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + layer * 0.22;

      petals.push(
        <Petal
          key={`${layer}-${i}`}
          angle={angle}
          layer={layer}
          texture={texture}
        />
      );
    }
  }

  return (
    <group position={[0, 0.15, 0]}>
      <group position={[0, 0.9, 0]}>
        {petals}

        <mesh position={[0, 0.12, 0]}>
          <sphereGeometry args={[0.28, 32, 24]} />
          <meshStandardMaterial color="#8b315f" roughness={0.8} />
        </mesh>
      </group>

      <mesh position={[0, -0.95, 0]}>
        <cylinderGeometry args={[0.045, 0.065, 2.2, 12]} />
        <meshStandardMaterial color="#326c47" />
      </mesh>

      <Leaf angle={-1.1} />
      <Leaf angle={2.0} />
    </group>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 1.3, 5.4], fov: 37 }} dpr={[1, 2]}>
      <color attach="background" args={["#080609"]} />

      <ambientLight intensity={1.3} />
      <pointLight position={[3, 4, 4]} intensity={55} color="#ffc0dc" />
      <pointLight position={[-4, 1, -3]} intensity={30} color="#a63e83" />

      <Stars
        radius={35}
        depth={15}
        count={450}
        factor={1.5}
        fade
        speed={0.3}
      />

      <Flower />

      <OrbitControls
        enablePan={false}
        minDistance={3.8}
        maxDistance={7.5}
        minPolarAngle={0.5}
        maxPolarAngle={2.4}
        autoRotate
        autoRotateSpeed={0.35}
      />
    </Canvas>
  );
}

export default function App() {
  return (
    <main className="page">
      <section className="showcase">
        <header className="window-bar">
          <div className="traffic">
            <i />
            <i />
            <i />
          </div>

          <span>Flower · three.js</span>
          <span className="window-right">
            A little love, in every language
          </span>
        </header>

        <div className="hero">
          <div className="counter">
            <strong>22,000</strong>
            <span>times “I love you”</span>
            <small>{translations.length} languages</small>
          </div>

          <div className="flower-scene">
            <Scene />
          </div>

          <p className="caption">
            i wrote “i love you” 22,000 times
            <br />
            at 2am
          </p>
        </div>

        <section className="language-panel">
          <div className="panel-heading">
            <span>index.html</span>
            <span>translations · {translations.length} languages</span>
          </div>

          <div className="language-grid">
            {translations.map(([language, phrase], i) => (
              <div className="translation" key={language}>
                <span className="line-no">
                  {String(i + 1).padStart(3, "0")}
                </span>

                <span className="language">{language}</span>
                <span className="phrase">{phrase}</span>
              </div>
            ))}
          </div>
        </section>

        <footer>
          MADE WITH LOVE · MOVE YOUR CURSOR TO EXPLORE
        </footer>
      </section>
    </main>
  );
}
