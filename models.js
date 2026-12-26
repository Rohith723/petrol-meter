// Vehicle list generated from vehicle-mileage-list.pdf.
// Figures vary by variant and year, so riders should confirm with their manual.
// group, name, fuel, company claim, typical real figure, starting guess, tank litres
const vehicles = [
  ["Two-wheeler", "Ather 450 S", "EV", "122 km", "", 79, 0],
  ["Two-wheeler", "Ather 450X 3.7 kWh", "EV", "161 km", "", 105, 0],
  ["Two-wheeler", "Ather Rizta 2.9 kWh", "EV", "123 km", "", 80, 0],
  ["Two-wheeler", "Ather Rizta 3.7 kWh", "EV", "159 km", "", 103, 0],
  ["Two-wheeler", "Bajaj Chetak 3001", "EV", "127 km", "", 83, 0],
  ["Two-wheeler", "Bajaj Chetak 3501", "EV", "153 km", "", 99, 0],
  ["Two-wheeler", "Honda Activa e", "EV", "102 km", "", 66, 0],
  ["Two-wheeler", "Ola S1 X 2 kWh", "EV", "108 km", "", 70, 0],
  ["Two-wheeler", "Ola S1 X 3 kWh", "EV", "176 km", "", 114, 0],
  ["Two-wheeler", "Ola S1 X 4 kWh", "EV", "242 km", "", 157, 0],
  ["Two-wheeler", "TVS iQube 2.3 kWh", "EV", "114 km", "", 74, 0],
  ["Two-wheeler", "TVS iQube ST 5.3 kWh", "EV", "212 km", "", 138, 0],
  ["Two-wheeler", "Vida VX2 Go 2.2 kWh", "EV", "93 km", "", 60, 0],
  ["Two-wheeler", "Vida VX2 Go 3.4 kWh", "EV", "146 km", "", 95, 0],
  ["Two-wheeler", "Vida VX2 Plus 3.4 kWh", "EV", "142 km", "", 92, 0],
  ["Two-wheeler", "Vida VX2 Plus 4.4 kWh", "EV", "187 km", "", 122, 0],
  ["Four-wheeler", "Tata Tiago.ev 19.2 kWh", "EV", "250 km", "150–160 km", 150, 0],
  ["Four-wheeler", "Tata Tiago.ev 24 kWh", "EV", "315 km", "190–210 km", 190, 0],
  ["Four-wheeler", "Tata Punch.ev 25 kWh", "EV", "315 km", "190–210 km", 190, 0],
  ["Four-wheeler", "Tata Punch.ev 35 kWh", "EV", "421 km", "270–290 km", 270, 0],
  ["Four-wheeler", "Tata Punch.ev 40 kWh", "EV", "468 km", "", 304, 0],
  ["Four-wheeler", "Tata Nexon.ev 30 kWh", "EV", "325 km", "210–230 km", 210, 0],
  ["Four-wheeler", "Tata Nexon.ev 40.5 kWh", "EV", "465 km", "290–310 km", 290, 0],
  ["Four-wheeler", "Tata Nexon.ev 45 kWh", "EV", "489 km", "350–370 km", 350, 0],
  ["Four-wheeler", "Tata Curvv.ev 45 kWh", "EV", "502 km", "330–350 km", 330, 0],
  ["Four-wheeler", "Tata Curvv.ev 55 kWh", "EV", "585 km", "400–425 km", 400, 0],
  ["Four-wheeler", "Tata Tigor.ev", "EV", "315 km", "", 205, 0],
  ["Four-wheeler", "MG Comet EV", "EV", "230 km", "170–190 km", 170, 0],
  ["Four-wheeler", "MG Windsor EV", "EV", "331 km", "250–280 km", 250, 0],
  ["Two-wheeler", "TVS Scooty Zest 110", "Petrol", "45–48 km/L", "42–45 km/L", 42, 4.9],
  ["Two-wheeler", "Hero Splendor Plus / XTEC", "Petrol", "70–83.2 km/L", "60–72 km/L", 60.0, 9.8],
  ["Two-wheeler", "Hero HF Deluxe / HF 100", "Petrol", "70–72 km/L", "60–65 km/L", 60.0, 0],
  ["Two-wheeler", "Hero Passion Plus", "Petrol", "70–71 km/L", "58–64 km/L", 58.0, 0],
  ["Two-wheeler", "Hero Super Splendor XTEC", "Petrol", "68–72 km/L", "55–62 km/L", 55.0, 0],
  ["Two-wheeler", "Hero Glamour / Glamour X 125", "Petrol", "65 km/L", "52–58 km/L", 52.0, 0],
  ["Two-wheeler", "Hero Xtreme 125R", "Petrol", "66 km/L", "52–58 km/L", 52.0, 0],
  ["Two-wheeler", "Hero XPulse 200 4V", "Petrol", "40–45 km/L", "35–40 km/L", 35.0, 0],
  ["Two-wheeler", "Bajaj Platina 100", "Petrol", "70–75 km/L", "62–70 km/L", 62.0, 0],
  ["Two-wheeler", "Bajaj Platina 110 / CT 110X", "Petrol", "70 km/L", "60–66 km/L", 60.0, 0],
  ["Two-wheeler", "Bajaj Freedom 125 (CNG)", "CNG", "102 km/kg", "85–95 km/kg", 85.0, 0],
  ["Two-wheeler", "Bajaj Freedom 125", "Petrol", "65 km/L", "", 48.8, 0],
  ["Two-wheeler", "Bajaj Pulsar 125 / NS 125", "Petrol", "55–64 km/L", "48–55 km/L", 48.0, 0],
  ["Two-wheeler", "Bajaj Pulsar 150 / N160", "Petrol", "47–52 km/L", "42–47 km/L", 42.0, 0],
  ["Two-wheeler", "Bajaj Pulsar NS200 / RS200", "Petrol", "35–40 km/L", "30–35 km/L", 30.0, 0],
  ["Two-wheeler", "Bajaj Dominar 400", "Petrol", "27–30 km/L", "24–28 km/L", 24.0, 0],
  ["Two-wheeler", "Honda Shine 100 / Livo", "Petrol", "65–70 km/L", "58–64 km/L", 58.0, 0],
  ["Two-wheeler", "Honda Shine 125 / SP 125", "Petrol", "63–65 km/L", "55–60 km/L", 55.0, 0],
  ["Two-wheeler", "Honda Unicorn", "Petrol", "60 km/L", "50–55 km/L", 50.0, 0],
  ["Two-wheeler", "Honda Hornet 2.0 / CB200X", "Petrol", "42–45 km/L", "38–42 km/L", 38.0, 0],
  ["Two-wheeler", "Honda H’ness CB350 / CB350RS", "Petrol", "35–42 km/L", "32–36 km/L", 32.0, 0],
  ["Two-wheeler", "TVS Sport / Radeon", "Petrol", "68–73 km/L", "60–66 km/L", 60.0, 0],
  ["Two-wheeler", "TVS Raider 125", "Petrol", "67–71.94 km/L", "55–60 km/L", 55.0, 0],
  ["Two-wheeler", "TVS Apache RTR 160 / 160 4V", "Petrol", "45–50 km/L", "40–45 km/L", 40.0, 0],
  ["Two-wheeler", "TVS Apache RTR 200 4V", "Petrol", "37–40 km/L", "33–37 km/L", 33.0, 0],
  ["Two-wheeler", "TVS Ronin", "Petrol", "42 km/L", "36–40 km/L", 36.0, 0],
  ["Two-wheeler", "Yamaha FZ-S Fi / FZ-X (Hybrid)", "Petrol", "60 km/L", "48–53 km/L", 48.0, 0],
  ["Two-wheeler", "Yamaha MT-15 V2 / R15 V4", "Petrol", "45–52 km/L", "40–46 km/L", 40.0, 0],
  ["Two-wheeler", "Royal Enfield Hunter 350 / Classic 350 / Bullet 350", "Petrol", "35–37 km/L", "30–35 km/L", 30.0, 0],
  ["Two-wheeler", "Royal Enfield Meteor 350", "Petrol", "35 km/L", "30–34 km/L", 30.0, 0],
  ["Two-wheeler", "Royal Enfield Himalayan 450 / Guerrilla 450", "Petrol", "28–30 km/L", "25–28 km/L", 25.0, 0],
  ["Two-wheeler", "Royal Enfield Interceptor 650 / Continental GT 650", "Petrol", "23–25 km/L", "20–23 km/L", 20.0, 0],
  ["Two-wheeler", "KTM / Triumph Duke 200 / Duke 250 / Speed 400", "Petrol", "28–35 km/L", "25–31 km/L", 25.0, 0],
  ["Two-wheeler", "TVS XL100 (Moped)", "Petrol", "65–80 km/L", "55–65 km/L", 55.0, 0],
  ["Two-wheeler", "TVS Jupiter 110", "Petrol", "53.84–61.2 km/L", "46–54 km/L", 46.0, 5.1],
  ["Two-wheeler", "TVS Jupiter 125", "Petrol", "50–57 km/L", "45–52 km/L", 45.0, 0],
  ["Two-wheeler", "TVS Ntorq 125 / 150", "Petrol", "41–48.5 km/L", "36–43 km/L", 36.0, 0],
  ["Two-wheeler", "Honda Activa 110 (6G)", "Petrol", "47–59.5 km/L", "45–50 km/L", 45.0, 5.3],
  ["Two-wheeler", "Honda Activa 125", "Petrol", "47–52 km/L", "42–47 km/L", 42.0, 5.3],
  ["Two-wheeler", "Honda Dio 110 / Dio 125", "Petrol", "48–50 km/L", "42–48 km/L", 42.0, 0],
  ["Two-wheeler", "Suzuki Access 125", "Petrol", "45–52 km/L", "45–50 km/L", 45.0, 5.3],
  ["Two-wheeler", "Suzuki Burgman Street / Avenis 125", "Petrol", "48–55 km/L", "43–48 km/L", 43.0, 0],
  ["Two-wheeler", "Yamaha Fascino 125 / RayZR 125 Hybrid", "Petrol", "49–68 km/L", "48–55 km/L", 48.0, 0],
  ["Two-wheeler", "Yamaha Aerox 155", "Petrol", "40–45 km/L", "35–40 km/L", 35.0, 0],
  ["Two-wheeler", "Hero Pleasure Plus / Xoom 110", "Petrol", "50–53.4 km/L", "45–50 km/L", 45.0, 4.8],
  ["Two-wheeler", "Hero Destini 125 / Xoom 125", "Petrol", "52.8–60 km/L", "45–52 km/L", 45.0, 5.3],
  ["Four-wheeler", "Maruti Suzuki Alto K10", "Petrol", "24.9 km/L", "18–21 km/L", 18.0, 0],
  ["Four-wheeler", "Maruti Suzuki Alto K10 (CNG)", "CNG", "33.85 km/kg", "26–29 km/kg", 26.0, 0],
  ["Four-wheeler", "Maruti Suzuki S-Presso", "Petrol", "25.3 km/L", "18–21 km/L", 18.0, 0],
  ["Four-wheeler", "Maruti Suzuki S-Presso (CNG)", "CNG", "32.73 km/kg", "25–28 km/kg", 25.0, 0],
  ["Four-wheeler", "Maruti Suzuki Celerio", "Petrol", "26.68 km/L", "19–22 km/L", 19.0, 0],
  ["Four-wheeler", "Maruti Suzuki Celerio (CNG)", "CNG", "34.43 km/kg", "27–30 km/kg", 27.0, 0],
  ["Four-wheeler", "Maruti Suzuki Wagon R", "Petrol", "25.19 km/L", "18–21 km/L", 18.0, 0],
  ["Four-wheeler", "Maruti Suzuki Wagon R (CNG)", "CNG", "34.05 km/kg", "26–29 km/kg", 26.0, 0],
  ["Four-wheeler", "Maruti Suzuki Swift", "Petrol", "25.75 km/L", "18–22 km/L", 18.0, 0],
  ["Four-wheeler", "Maruti Suzuki Swift (CNG)", "CNG", "32.85 km/kg", "26–29 km/kg", 26.0, 0],
  ["Four-wheeler", "Maruti Suzuki Baleno / Toyota Glanza", "Petrol", "22.94 km/L", "17–20 km/L", 17.0, 0],
  ["Four-wheeler", "Maruti Suzuki Baleno / Toyota Glanza (CNG)", "CNG", "30.61 km/kg", "24–27 km/kg", 24.0, 0],
  ["Four-wheeler", "Maruti Suzuki Dzire", "Petrol", "25.71 km/L", "18–22 km/L", 18.0, 0],
  ["Four-wheeler", "Maruti Suzuki Dzire (CNG)", "CNG", "33.73 km/kg", "26–29 km/kg", 26.0, 0],
  ["Four-wheeler", "Tata Tiago / Tigor", "Petrol", "20.09 km/L", "15–18 km/L", 15.0, 0],
  ["Four-wheeler", "Tata Tiago / Tigor (CNG)", "CNG", "28.06 km/kg", "22–25 km/kg", 22.0, 0],
  ["Four-wheeler", "Tata Altroz", "Petrol", "19.3 km/L", "15–17 km/L", 15.0, 0],
  ["Four-wheeler", "Tata Altroz (Diesel)", "Diesel", "23.6 km/L", "19–21 km/L", 19.0, 0],
  ["Four-wheeler", "Hyundai Grand i10 Nios / Aura", "Petrol", "20.7 km/L", "15–18 km/L", 15.0, 0],
  ["Four-wheeler", "Hyundai Grand i10 Nios / Aura (CNG)", "CNG", "27.0 km/kg", "22–25 km/kg", 22.0, 0],
  ["Four-wheeler", "Hyundai i20", "Petrol", "19.6–20.3 km/L", "14–17 km/L", 14.0, 0],
  ["Four-wheeler", "Hyundai Verna", "Petrol", "18.6–20.6 km/L", "13–17 km/L", 13.0, 0],
  ["Four-wheeler", "Honda Amaze", "Petrol", "18.6–19.4 km/L", "14–17 km/L", 14.0, 0],
  ["Four-wheeler", "Honda City / City e:HEV", "Petrol", "18.4 km/L", "13–16 km/L", 13.0, 0],
  ["Four-wheeler", "Honda City / City e:HEV (Hybrid)", "Hybrid", "27.13 km/L", "21–24 km/L", 21.0, 0],
  ["Four-wheeler", "Renault Kwid", "Petrol", "21.7–22.3 km/L", "16–19 km/L", 16.0, 0],
  ["Four-wheeler", "VW / Skoda Virtus / Slavia", "Petrol", "18.1–20.8 km/L", "13–16 km/L", 13.0, 0],
  ["Four-wheeler", "Maruti Suzuki Fronx / Toyota Taisor", "Petrol", "22.89 km/L", "16–19 km/L", 16.0, 0],
  ["Four-wheeler", "Maruti Suzuki Fronx / Toyota Taisor (CNG)", "CNG", "28.51 km/kg", "24–27 km/kg", 24.0, 0],
  ["Four-wheeler", "Maruti Suzuki Brezza", "Petrol", "19.89 km/L", "14–17 km/L", 14.0, 0],
  ["Four-wheeler", "Maruti Suzuki Brezza (CNG)", "CNG", "25.51 km/kg", "22–25 km/kg", 22.0, 0],
  ["Four-wheeler", "Maruti Suzuki Grand Vitara / Toyota Hyryder (Hybrid)", "Hybrid", "27.97 km/L", "20–24 km/L", 20.0, 0],
  ["Four-wheeler", "Maruti Suzuki Grand Vitara / Toyota Hyryder (CNG)", "CNG", "26.6 km/kg", "", 20.0, 0],
  ["Four-wheeler", "Maruti Suzuki Ertiga / XL6 / Toyota Rumion", "Petrol", "20.51 km/L", "14–17 km/L", 14.0, 0],
  ["Four-wheeler", "Maruti Suzuki Ertiga / XL6 / Toyota Rumion (CNG)", "CNG", "26.11 km/kg", "21–24 km/kg", 21.0, 0],
  ["Four-wheeler", "Maruti Suzuki Eeco (Van)", "Petrol", "19.71 km/L", "14–16 km/L", 14.0, 0],
  ["Four-wheeler", "Maruti Suzuki Eeco (Van) (CNG)", "CNG", "26.78 km/kg", "21–24 km/kg", 21.0, 0],
  ["Four-wheeler", "Tata Punch", "Petrol", "20.09 km/L", "15–17 km/L", 15.0, 0],
  ["Four-wheeler", "Tata Punch (CNG)", "CNG", "26.99 km/kg", "20–24 km/kg", 20.0, 0],
  ["Four-wheeler", "Tata Nexon", "Petrol", "17.4 km/L", "13–15 km/L", 13.0, 0],
  ["Four-wheeler", "Tata Nexon (Diesel)", "Diesel", "24.08 km/L", "17–20 km/L", 17.0, 0],
  ["Four-wheeler", "Tata Harrier / Safari (Diesel)", "Diesel", "16.3–16.8 km/L", "12–15 km/L", 12.0, 0],
  ["Four-wheeler", "Hyundai Exter", "Petrol", "19.4 km/L", "15–17 km/L", 15.0, 0],
  ["Four-wheeler", "Hyundai Exter (CNG)", "CNG", "27.1 km/kg", "22–25 km/kg", 22.0, 0],
  ["Four-wheeler", "Hyundai Venue", "Petrol", "17.5 km/L", "13–15 km/L", 13.0, 0],
  ["Four-wheeler", "Hyundai Venue (Diesel)", "Diesel", "24.2 km/L", "17–20 km/L", 17.0, 0],
  ["Four-wheeler", "Hyundai Creta", "Petrol", "17.4 km/L", "12–15 km/L", 12.0, 0],
  ["Four-wheeler", "Hyundai Creta (Diesel)", "Diesel", "21.8 km/L", "16–19 km/L", 16.0, 0],
  ["Four-wheeler", "Kia Sonet / Syros", "Petrol", "18.4 km/L", "13–16 km/L", 13.0, 0],
  ["Four-wheeler", "Kia Sonet / Syros (Diesel)", "Diesel", "24.1 km/L", "17–20 km/L", 17.0, 0],
  ["Four-wheeler", "Kia Seltos / Carens", "Petrol", "17.0 km/L", "12–15 km/L", 12.0, 0],
  ["Four-wheeler", "Kia Seltos / Carens (Diesel)", "Diesel", "21.0 km/L", "16–18 km/L", 16.0, 0],
  ["Four-wheeler", "Mahindra XUV 3XO", "Petrol", "18.8 km/L", "13–15 km/L", 13.0, 0],
  ["Four-wheeler", "Mahindra XUV 3XO (Diesel)", "Diesel", "21.2 km/L", "16–19 km/L", 16.0, 0],
  ["Four-wheeler", "Mahindra Bolero / Bolero Neo (Diesel)", "Diesel", "16.0–17.2 km/L", "13–15 km/L", 13.0, 0],
  ["Four-wheeler", "Mahindra Thar / Thar ROXX", "Petrol", "12.4 km/L", "9–11 km/L", 9.0, 0],
  ["Four-wheeler", "Mahindra Thar / Thar ROXX (Diesel)", "Diesel", "15.2 km/L", "12–14 km/L", 12.0, 0],
  ["Four-wheeler", "Mahindra Scorpio Classic / Scorpio-N", "Petrol", "12.7 km/L", "9–11 km/L", 9.0, 0],
  ["Four-wheeler", "Mahindra Scorpio Classic / Scorpio-N (Diesel)", "Diesel", "15.4 km/L", "12–15 km/L", 12.0, 0],
  ["Four-wheeler", "Mahindra XUV700 / XUV 7XO", "Petrol", "13.0 km/L", "9–11 km/L", 9.0, 0],
  ["Four-wheeler", "Mahindra XUV700 / XUV 7XO (Diesel)", "Diesel", "18.5–20.1 km/L", "13–16 km/L", 13.0, 0],
  ["Four-wheeler", "Toyota Innova Crysta (Diesel)", "Diesel", "12–14 km/L", "10–13 km/L", 10.0, 0],
  ["Four-wheeler", "Toyota Innova Hycross / Maruti Invicto", "Petrol", "16.1 km/L", "11–13 km/L", 11.0, 0],
  ["Four-wheeler", "Toyota Innova Hycross / Maruti Invicto (Hybrid)", "Hybrid", "23.24 km/L", "18–21 km/L", 18.0, 0],
  ["Four-wheeler", "Toyota Fortuner", "Petrol", "10.0 km/L", "7–9 km/L", 7.0, 0],
  ["Four-wheeler", "Toyota Fortuner (Diesel)", "Diesel", "14.2 km/L", "10–12 km/L", 10.0, 0],
  ["Four-wheeler", "MG Hector / Astor / Windsor EV", "Petrol", "13–15 km/L", "10–12 km/L", 10.0, 0],
  ["Three-wheeler", "Bajaj / Piaggio RE / Ape (3-Wheeler Auto) (CNG)", "CNG", "35–45 km/kg", "28–36 km/kg", 28.0, 0],
  ["Three-wheeler", "Bajaj / Piaggio RE / Ape (3-Wheeler Auto) (Diesel)", "Diesel", "30–36 km/L", "", 22.5, 0],
  ["Commercial", "Tata Ace Gold (Diesel)", "Diesel", "21–22 km/L", "16–19 km/L", 16.0, 0],
  ["Commercial", "Tata Ace Gold (CNG)", "CNG", "21.4 km/kg", "17–20 km/kg", 17.0, 0],
  ["Commercial", "Mahindra Jeeto / Supro (Diesel)", "Diesel", "21–26 km/L", "17–22 km/L", 17.0, 0],
  ["Commercial", "Mahindra Jeeto / Supro (CNG)", "CNG", "33 km/kg", "25–29 km/kg", 25.0, 0],
  ["Commercial", "Maruti Suzuki Super Carry", "Petrol", "18 km/L", "14–16 km/L", 14.0, 0],
  ["Commercial", "Maruti Suzuki Super Carry (CNG)", "CNG", "23.24 km/kg", "19–22 km/kg", 19.0, 0],
  ["Commercial", "Tata Intra (V10 / V30 / V50) (Diesel)", "Diesel", "17–20 km/L", "14–17 km/L", 14.0, 0],
  ["Commercial", "Mahindra Bolero Pik-Up / MaXX HD (Diesel)", "Diesel", "13–17 km/L", "11–15 km/L", 11.0, 0],
  ["Commercial", "Ashok Leyland Dost+ / Bada Dost (Diesel)", "Diesel", "15–19.6 km/L", "12–16 km/L", 12.0, 0],
  ["Commercial", "Force Traveller (Tempo Traveller) (Diesel)", "Diesel", "11–14 km/L", "8–11 km/L", 8.0, 0],
  ["Commercial", "Tata / Eicher 407 / Pro 2049 (LCV Trucks) (Diesel)", "Diesel", "9–11 km/L", "7–9.5 km/L", 7.0, 0],
  ["Commercial", "Tata / Ashok Leyland Heavy Trucks / Tipper / Multi- Axle (Diesel)", "Diesel", "3.5–5.5 km/L", "2.5–4.5 km/L", 2.5, 0],
  ["Commercial", "Tata / Ashok Leyland City / Intercity Buses (Diesel)", "Diesel", "3.5–5.0 km/L", "2.8–4.2 km/L", 2.8, 0],
];

const isEv = Boolean($('evModel'));
const picker = $(isEv ? 'evModel' : 'model');
const typePicker = $('vehicleType');
const store = () => (isEv ? ev : data);
const list = vehicles.filter(v => (v[2] === 'EV') === isEv);
const chosen = () => list.find(v => v[1] === store().model);

function fillModels() {
  picker.length = 1;
  list.filter(v => v[0] === typePicker.value).forEach(v => picker.add(new Option(v[1], v[1])));
  picker.value = store().model || '';
}

[...new Set(list.map(v => v[0]))].forEach(group => typePicker.add(new Option(group, group)));
if (chosen()) typePicker.value = chosen()[0];
fillModels();
typePicker.onchange = fillModels;

function compare() {
  const item = chosen();
  let text = '';
  if (item) {
    const [, , fuel, claim, real] = item;
    text = `Company claim: ${claim}.` + (real ? ` Typical real use: ${real}.` : '');
    if (isEv && ev.rides) text += ` Your rides show about ${Math.round(ev.full)} km.`;
    if (!isEv && avg()) text += ` Yours: ${avg().toFixed(1)} ${fuel === 'CNG' ? 'km/kg' : 'km/L'}.`;
    if (fuel === 'CNG') text += ' For CNG, enter price per kg and read litres as kg.';
  }
  $('claim').textContent = text;
}

picker.onchange = () => {
  store().model = picker.value;
  const item = chosen();
  if (item && isEv && !ev.rides) {
    ev.full = item[5];
    $('full').value = ev.full;
  }
  if (item && !isEv) {
    data.guess = item[5];
    // 0 means the list has no tank size, so the rider types it
    data.tank = item[6];
  }
  save();
  show();
  compare();
};

setInterval(compare, 2000);
compare();

// Let riders ask for a missing vehicle. The request opens as a GitHub issue.
const request = document.createElement('p');
const link = document.createElement('a');
const body = `Vehicle type: ${isEv ? 'Electric' : 'Petrol'}
Brand and model:
Variant and year:
Company claimed mileage or range:
Tank or battery size:`;
link.href = 'https://github.com/Rohith723/petrol-meter/issues/new?title=' +
  encodeURIComponent('Add my vehicle') + '&body=' + encodeURIComponent(body);
link.target = '_blank';
link.rel = 'noopener';
link.textContent = 'Vehicle missing? Request it';
request.append(link, ' (needs a GitHub account)');
$('claim').after(request);
