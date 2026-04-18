class CorrectiveAction {

    constructor(page) {
        this.page = page;
        this.auditMenu = page.getByText('🔷 Audit & Inspection');
        this.correctiveActionLink = page.locator('//*[@id="menu_0_1"]/li[5]/a'); 
        this.facility = page.getByText('️⃣ Facility');
        this.correctiveText = this.page.locator('text=Corrective');
        this.themecloseBtn = page.getByRole('button', { name: 'Close' });
      
        
    
    }

    async navigate() {

    console.log('STEP: Open Audit Menu');

    await this.auditMenu.waitFor({ state: 'visible' });
    await this.auditMenu.click();
    await this.facility.click();
    
  

    // 🔥 wait for menu container to load
   

    console.log('STEP: Click Corrective Action');

    await this.correctiveActionLink.waitFor({ state: 'visible' });

    await Promise.all([
      this.page.waitForLoadState('domcontentloaded'),
      this.correctiveActionLink.click()
    ]);

    console.log('✅ Navigated to Corrective Actions');
  }

    async clickEditCA() {

  
        const editBtn = this.page.getByRole('link', { name: '✏️' }).nth(3);
        await editBtn.waitFor({ state: 'visible' });
        await editBtn.click();
}
     async fillAllChecklists(rootCause, correctiveAction, dateValue){
     // ADD 'await' to pause the test until the filling is done
     await this.page.getByRole('textbox').first().fill(rootCause);
     
     await this.page.getByRole('textbox').nth(1).fill(correctiveAction);
     
     await this.page.getByRole('row', { name: '2 OSH policies & procedures' }).locator('input[type="date"]').fill(dateValue);
  }

     async clicksubmit() {
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[2]/td[13]/button').click();
     }

     async fillCAChecklist2(rootCause, correctiveAction, dateValue) {
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[3]/td[9]/textarea').fill(rootCause);
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[3]/td[10]/textarea').fill(correctiveAction);
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[3]/td[12]/input').fill(dateValue);
     }
     
     async clicksubmit2() {
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[3]/td[13]/button').click();
     }

     async fillCAChecklist3(rootCause, correctiveAction, dateValue) {
      await this.page.locator('//*[@id="observation-table-0"]/td/div/table/tbody/tr/td[7]/textarea').fill(rootCause);
      await this.page.locator('//*[@id="observation-table-0"]/td/div/table/tbody/tr/td[8]/textarea').fill(correctiveAction);
      await this.page.locator('//*[@id="observation-table-0"]/td/div/table/tbody/tr/td[10]/input').fill(dateValue);
     }
      async clicksubmit3() {
        await this.page.locator('//*[@id="observation-table-0"]/td/div/table/tbody/tr/td[11]/button').click();
      }

     async fillCAChecklist4(rootCause, correctiveAction, dateValue) {
      await this.page.locator('textarea').nth(4).fill(rootCause);
      await this.page.locator('textarea').nth(5).fill(correctiveAction);
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[4]/td[12]/input').fill(dateValue);
      
     }

     async clicksubmit4() {
     await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[4]/td[13]/button').click();
}

    async fillCAChecklist5(rootCause, correctiveAction, dateValue) {
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[6]/td[9]/textarea').fill(rootCause);
      await this.page.locator('tr:nth-child(7) > td:nth-child(10) > .form-control').fill(correctiveAction);
      await this.page.getByRole('row', { name: '1 Roles and Responsibilities' }).locator('input[type="date"]').fill(dateValue);

}
    async clicksubmit5() { 
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[6]/td[13]/button').click();

}
   async fillCAChecklist6(rootCause, correctiveAction, dateValue) {
      await this.page.locator('//*[@id="observation-table-1"]/td/div/table/tbody/tr/td[7]/textarea').fill(rootCause);
      await this.page.locator('//*[@id="observation-table-1"]/td/div/table/tbody/tr/td[8]/textarea').fill(correctiveAction);
      await this.page.locator('//*[@id="observation-table-1"]/td/div/table/tbody/tr/td[10]/input').fill(dateValue);
}
    async clicksubmit6() {
      await this.page.locator('//*[@id="observation-table-1"]/td/div/table/tbody/tr/td[11]/button').click();
}
  async fillCAChecklist7 (rootCause, correctiveAction, dateValue) { 
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[10]/td[9]/textarea').fill(rootCause);
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[10]/td[10]/textarea').fill(correctiveAction);
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[10]/td[12]/input').fill(dateValue);
  }
  async clicksubmit7() {
      await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[10]/td[13]/button').click();
  }
  async fillCAChecklist8 (rootCause, correctiveAction, dateValue) {
      await this.page.locator('//*[@id="observation-table-2"]/td/div/table/tbody/tr/td[7]/textarea').fill(rootCause);
      await this.page.locator('//*[@id="observation-table-2"]/td/div/table/tbody/tr/td[8]/textarea').fill(correctiveAction);
      await this.page.locator('//*[@id="observation-table-2"]/td/div/table/tbody/tr/td[10]/input').fill(dateValue);

}
  async clicksubmit8() {
     await this.page.locator('//*[@id="observation-table-2"]/td/div/table/tbody/tr/td[11]/button').click();
  }

  async okPopup() {
    await this.page.locator('xpath=/html/body/div[8]/div/div[6]/button[1]').click();
  }
  
  async fillCAChecklist9(rootCause, correctiveAction, dateValue) {
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[12]/td[9]/textarea').fill(rootCause);
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[12]/td[10]/textarea').fill(correctiveAction);
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[12]/td[12]/input').fill(dateValue);
  }
  async clicksubmit9(){
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[12]/td[13]/button').click();
  }
  
  async fillCAChecklist10(rootCause, correctiveAction, dateValue) {
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[13]/td[9]/textarea').fill(rootCause);
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[13]/td[10]/textarea').fill(correctiveAction);
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[13]/td[12]/input').fill(dateValue);
  }
  async clicksubmit10() {
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[13]/td[13]/button').click();
  }

  async fillCAChecklist11(rootCause, correctiveAction, dateValue) {
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[14]/td[9]/textarea').fill(rootCause);
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[14]/td[10]/textarea').fill(correctiveAction);
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[14]/td[12]/input').fill(dateValue);
  }
  async clicksubmit11() {
    await this.page.locator('//*[@id="AuditorFormSection"]/div/div[3]/table/tbody/tr[14]/td[13]/button').click();
  }

  async fillCAChecklist12(rootCause, correctiveAction, dateValue) {
    await this.page.locator('//*[@id="observation-table-3"]/td/div/table/tbody/tr/td[7]/textarea').fill(rootCause);
    await this.page.locator('//*[@id="observation-table-3"]/td/div/table/tbody/tr/td[8]/textarea').fill(correctiveAction);
    await this.page.locator('//*[@id="observation-table-3"]/td/div/table/tbody/tr/td[10]/input').fill(dateValue);
  }
  async clicksubmit12() {
    await this.page.locator('//*[@id="observation-table-3"]/td/div/table/tbody/tr/td[11]/button').click();
  }
 
}

module.exports = { CorrectiveAction };