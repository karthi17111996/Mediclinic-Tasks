 const { test, expect } = require('../fixtures/Mediclinic.fixture');

test('Auditor Actions', async ({ loginPage, auditorActions, page }) => {

//   console.log('STEP 1: Login as Auditor');
//   await loginPage.goto();
//   await loginPage.login('80102276', 'Med@2026');

//   console.log('STEP 2: Navigate to Audit List');
//   await auditorActions.navigate();

//   console.log('STEP 3: Click Edit');
//   await auditorActions.clickEditAudit();

      

//   const batchSize = 10;

//    // 🔥 HANDLE DROPDOWNS IN SAFE BATCHES
//   for (let i = 0; i < 45; i += batchSize) {

//     console.log(`🚀 Dropdown Batch ${i} → ${i + batchSize}`);

//     for (let j = 0; j < batchSize && (i + j) < 45; j++) {

//       await auditorActions.selectCompliance(
//         i + j,
//         (i + j) % 2 === 0 ? 'Met' : 'Not Met'
//       );

//     }

//     // 🔥 SAVE BEFORE CRASH
//     await auditorActions.saveAsDraft();

//     // 🔥 REOPEN FORM
//     await auditorActions.openEditFromList();

//   }

//   console.log('STEP: Handle Textboxes');

// const textBatchSize = 15;

// for (let i = 0; i < 69; i += textBatchSize) {

//   console.log(`🚀 Text Batch ${i} → ${i + textBatchSize}`);

//   for (let j = 0; j < textBatchSize && (i + j) < 69; j++) {

//     await auditorActions.enterText(
//       i + j,
//       `Audit comment ${i + j + 1}`
//     );

//   }

// //   // 🔥 SAVE + REOPEN
//   await auditorActions.saveAsDraft();
//   await auditorActions.openEditFromList();

// }
// console.log('STEP: Handle File Uploads');

// const fileBatchSize = 10;


// const filePath = '/Users/ardhasdev/Downloads/05b833udf.png';

// for (let i = 0; i < 57; i += fileBatchSize) {

//   console.log(`🚀 File Batch ${i} → ${i + fileBatchSize}`);

//   for (let j = 0; j < fileBatchSize && (i + j) < 57; j++) {

//     await auditorActions.uploadFile(i + j, filePath);

//   }

// //  🔥 SAVE + REOPEN
//   await auditorActions.saveAsDraft();
//   await auditorActions.openEditFromList();


// }

// // await auditorActions.addObservationRow(); // row 2
// //   await auditorActions.addObservationRow(); // row 3

// // //    🔹 STEP 2: Fill all rows
//   await auditorActions.fillObservation(0, 'Observation 1', 'Remarks 1');
//   await auditorActions.fillObservation(1, 'Observation 2', 'Remarks 2');
//   await auditorActions.fillObservation(2, 'Observation 3', 'Remarks 3');

// //   // 🔹 STEP 3: Delete added rows (IMPORTANT ORDER 🔥)

// //   // Delete last row first
//   //await auditorActions.deleteObservationRow(2);

// //   // Then delete second row
// //   await auditorActions.deleteObservationRow(1);
// console.log('STEP: Click Submit');
// await auditorActions.clickSubmit();

// console.log('STEP: Login as Lead Auditor');
// await loginPage.goto();
// await loginPage.login('80101967', 'Med@2026');

// console.log('STEP: Navigate to Audit List');
// await auditorActions.navigate();

// console.log('STEP: Click Edit');
// await auditorActions.clickEditAudit();

// console.log('STEP: Click Submit 2nd Time');
// await auditorActions.clickSubmit();

console.log('STEP:Login as Hospital Director');
await loginPage.goto();
await loginPage.login('80101994', 'Med@2026');

console.log('STEP: Navigate to Audit List');
await auditorActions.navigate();

console.log('STEP: Click Edit');
await auditorActions.clickEditAudit();

console.log('STEP: Hospital Director Approval');
await auditorActions.approveChecklist();





});

    


