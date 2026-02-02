/* 
- ให้เขียน Function ที่ชื่อว่า heaviestBagPair โดยมีคุณสมบัติดังนี้
    - รับ Parameter 1 ตัว คือ bagWeights มี Value Type เป็น Array ที่เก็บน้ำหนักกระเป๋านักเรียนแต่ละคน
        - Function นี้จะ Return กระเป๋านักเรียนคู่ที่มีน้ำหนักรวมกันมากที่สุด โดยกระเป๋า 2 ใบนี้ต้องวางอยู่ติดกัน
        - ถ้ามีกระเป๋าน้อยกว่า 2 ใบ ให้ Return null
*/

function heaviestBagPair(bagWeights) {
  // Start Coding Here
  if (bagWeights.length < 2) {
    return null;
  }

  // กำหนดค่านำหนักกระเป๋าสูงสุดไว้ที่ 0 ก่อน
  let maxWeight = 0;
  // กำหนดค่าคำตอบสุดท้ายที่เราจะรีเทิร์นออกไปจาก fn เป็น [] เปล่าไว้ก่อน เพราะผลลัพธ์สุดท้ายโจทย์ต้องการให้เรารีเทิร์นเป็น []
  let maxWeightBagPair = [];
  // length - 1 เพราะเราจะเช็คเป็นคู่ๆจนถึงตัวก่อนสุดท้าย ถ้าไม่ -1 จะเป็นการเปรียบเทียบค่าสุดท้ายกับ undefined (ตกขอบ) ผลลัพท์จะออกเป็น undefined
  for (let i = 0; i < bagWeights.length - 1; i++) {
    let currentWeight = bagWeights[i] + bagWeights[i + 1];
    if (currentWeight > maxWeight) {
      maxWeight = currentWeight;
      maxWeightBagPair = [bagWeights[i], bagWeights[i + 1]];
    }
  }
  return maxWeightBagPair;
}

console.log(heaviestBagPair([5, 8, 12, 15, 7]));
// Output: [12, 15] เพราะเป็นคู่กระเป๋าที่หนักที่สุด (27 กก.)

console.log(heaviestBagPair([10, 20, 5, 7, 15]));
// Output: [10, 20] เพราะเป็นคู่กระเป๋าที่หนักที่สุด (30 กก.)

console.log(heaviestBagPair([4]));
// Output: null เพราะมีกระเป๋าแค่ใบเดียว
