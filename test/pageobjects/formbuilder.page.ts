class FormPage {
    
    // ===== CREATE FORM =====

    get createFormBtn() { return $('(//div[normalize-space()="Create Form"])[last()]') }
    get titleInput() { return $('//input[@placeholder="Enter title"]') }
    get formBuilderBtn() { return $('(//div[contains(@class,"btn-container")]//button)[2]') }
    get createBtn() { return $('//button[contains(@class,"done")]') }
    get builderCanvasText() { return $('//div[contains(text(),"Click on the icons on the top bar")]') }

    // ===== BUILDER TOOLBAR =====

    get textIcon() { return $('//i[contains(@class,"vz-icon-text")]') }
    get integerIcon() { return $('//i[contains(@class,"vz-icon-integer")]') }
    get decimalIcon() { return $('//i[contains(@class,"vz-icon-decimal")]') }
    get choicesIcon() { return $('//i[contains(@class,"vz-icon-choice")]') }

    // ===== SIDEBAR COMMON =====

    get sidebarContainer() { return $('//div[contains(@class,"sidebar-container")]') }
    get fieldNameInput() { return $('//input[@placeholder="Enter unique name for the question"]') }
    get fieldLabelInput() { return $('//input[@placeholder="Enter display label"]') }
    get fieldDisplayNameInput() { return $('//input[@formcontrolname="displayName"]') }
    get propertyDoneBtn() {return $('//div[contains(@class,"sidebar-container")]//button[contains(@class,"done")]')}

    // ===== VALIDATION =====

    get validationAccordion() { return $('//span[normalize-space()="Validations"]') }
    get constraintInput() { return $('//input[@placeholder="Enter constraint expression"]') }

    // ===== BUILDER ACTION =====

    get splitArrowBtn() { return $('//button[contains(@class,"p-splitbutton-menubutton")]') }
    get readyStatus() { return $('//div[contains(@class,"status") and contains(@class,"ready")]') }

    // ===== CHOICES =====

    get addValueBlocks() {return $$('//div[contains(@class,"add-value")]')}
    get listNameInput() {return $('//input[@formcontrolname="listName"]')}
    get itemNameInputs() {return $$('//input[@formcontrolname="itemName"]')}
    get itemLabelInputs() {return $$('//input[@formcontrolname="itemLabel"]')}
    get confirmBtn() {return $('//button[normalize-space()="Confirm"]')}
    get choicesDoneBtn() {return $('//button[contains(@class,"done")]')}

    // ===== SELECT ICONS =====
    
    get selectOneIcon() {return $('//i[contains(@class,"icon-single-select")]')}
    get listOfValuesAccordion() {return $('//span[normalize-space()="List of Values"]/ancestor::a')}
    get dataSourceDropdown() {return $('//span[contains(@class,"p-dropdown-label")]')}
    get formChoicesOption() {return $('//li[@role="option"]//span[normalize-space()="Form Choices"]')}
    get choiceListDropdown() {return $('//p-dropdown[@formcontrolname="itemset"]//span[contains(@class,"p-dropdown-label")]')}
    get subjectListOption() {return $('//li[@role="option"]//span[normalize-space()="subject"]')}
    get multiSelectIcon() {return $('//i[contains(@class,"icon-multi-select")]')}

    // ===== TIME FIELD SELECTORS =====

    get timeIcon() {return $('//i[contains(@class,"vz-icon-clock")]')}
    get timeDescInput() {return $('//input[@formcontrolname="description"]')}
    get timeDefaultInput() {return $('//input[@formcontrolname="default"]')}
    get readOnlyToggle() {return $('//p-inputswitch[@formcontrolname="readOnly"]')}
    get doneBtn() {return $('//button[normalize-space()="Done"]')}

    // ===== DATE TIME FIELD =====

    get dateTimeIcon() {return $('//i[contains(@class,"vz-icon-date-time")]')}

    // ===== GROUP FIELD =====

    get groupIcon() {return $('//i[contains(@class,"vz-icon-users")]')}
    get appearanceAccordion() {return $('//span[normalize-space()="Appearance"]')}
    get appearanceDropdown() {return $('//p-dropdown')}
    get fieldListOption() {return $('//li[@aria-label="Field List"]')}
    get createdGroupRow() {return $('(//li[@role="treeitem"]//div[contains(@class,"cursor-pointer")])[last()]')}

    // ===== REPEAT GROUP ICON =====

    get repeatGroupIcon() {return $('//i[contains(@class,"vz-icon-repeat")]')}
    get repeatCountInput() {return $('//input[@formcontrolname="repeatCount"]')}

    // ===== TABLE OPTION =====
  
    get tableOption() {return $('//li[@aria-label="Table"]')}

    // ===== AUTO SHRINK TOGGLE =====

    get autoShrinkToggle() {return $('//p-inputswitch[@formcontrolname="allowRepeatAutoShrink"]')}
    get acknowledgeIcon() {return $('//i[contains(@class,"vz-icon-acknowledge")]')}

    // ===== MEDIA FIELD ICONS =====

    get audioIcon() { return $('//i[contains(@class,"vz-icon-audio")]') }
    get videoIcon() { return $('//i[contains(@class,"vz-icon-video")]') }
    get imageIcon() { return $('//i[contains(@class,"vz-icon-image")]') }
    get fileIcon()  { return $('//i[contains(@class,"vz-icon-file")]') }

    // ===== MEDIA FIELD ICONS =====

    get geoPointIcon() {return $('//i[contains(@class,"vz-icon-map-marker")]')}
    get geoTraceIcon() {return $('//i[contains(@class,"vz-icon-geotrace")]')}
    get geoShapeIcon() {return $('//i[contains(@class,"vz-icon-box")]')}

    // ===== CALCULATE AND NOTE =====
    
    get calculateIcon() {return $('//i[contains(@class,"vz-icon-calculate")]')}
    get noteIcon() {return $('//i[contains(@class,"vz-icon-notes")]')}
    get expressionsAccordion() {return $('//p-accordiontab[@formgroupname="expressions"]//*[@data-pc-section="headeraction"]')}
    get expressionInput() {return $('//input[@placeholder="Enter value"]')}

    // ===== ALLOCATIONS =====

    get dataTab() {return $('//div[contains(@class,"nav-link-item") and .//span[normalize-space()="Data"]]')}
    get allocationTab() {return $('//div[contains(@class,"nav-link-item") and .//span[normalize-space()="Allocation"]]')}
    get allocateBtn() {return $('//button[.//span[normalize-space()="Allocate"]]')}
    get firstUserPlusBtn() {return $('(//button[contains(@class,"p-button") and .//span[contains(@class,"pi-plus")]])[1]')}
    get saveAllocationBtn() {return $('//button[.//span[normalize-space()="Save"]]')}
    get allocatedCard() {return $('//div[contains(@class,"allocation")]')}
    get allocationCheckbox() {return $('//p-checkbox//div[contains(@class,"p-checkbox-box")]')}

    get generalIcon() {return $('//i[contains(@class,"vz-icon-user")]')}
    get permissionSidebar() {return $('//div[contains(@class,"p-sidebar")]')}
    get customRoleDropdown() {return $('//p-dropdown[@formcontrolname="role"]')}
    get enumeratorOption() {return $('//li[@aria-label="Enumerator"]')}
    get createPermissionsToggle() {return $('//p-inputswitch[@inputid="createPermissions"]')}
    get createAllocationsToggle() {return $('//p-inputswitch[@inputid="createAllocations"]')}
    get hideFormToggle() {return $('//p-inputswitch[@inputid="hideForm"]')}
    get mobileAccessDropdown() {return $('//p-dropdown[@formcontrolname="searchAccess"]')}
    get searchOnlineOfflineOption() {return $('//li[@aria-label="Search online and offline"]')}
    get permissionSaveButton() {return $('//p-sidebar//button[.//span[text()="Save"]]')}
    get viewPermissionIcon() {return $('//i[contains(@class,"vz-icon-eye")]')}
    get viewPermissionSidebar() {return $('//div[contains(@class,"p-sidebar")]//span[text()="View permission"]')}
    get scopeDropdownBox() {return $('//label[normalize-space()="Scope"]/following::div[contains(@class,"p-dropdown")][1]')}
    get ownRecordsOption() {return $('//li[@aria-label="Own records"]')}
    get editPermissionIcon() {return $('//i[contains(@class,"vz-icon-pencil")]')}
    get editPermissionSidebar() {return $('//span[text()="Edit permission"]')}
    get offlineSyncIcon() {return $('//i[contains(@class,"vz-icon-refresh")]')}
    get sidebarMask() {return $('.p-sidebar-mask')} 

    // ===== FIELD PROPERTIES =====

    get fieldPropertiesIcon() {return $('//i[contains(@class,"vz-icon-question")]')}
    get fieldPropertiesModal() {return $('//div[contains(@class,"p-sidebar") or contains(@class,"p-dialog")]')}
    get emptyFieldPropertyBox() {return $('//div[contains(@class,"p-sidebar-content")]//div[contains(@class,"cursor-pointer")]')}
    get selectFieldDropdown() {return $('//p-dropdown[@placeholder="Select field"]')}
    get autoDisplayOption() {return $('//li[@role="option"]//span[text()="Auto Display"]')}
    get propertyDropdown() {return $('//p-dropdown[@placeholder="Property"]')}
    get editableOption() {return $('//li[@role="option"]//span[text()="Editable"]')}
    get valueDropdown() {return $('//p-dropdown[@placeholder="Select value"]')}
    get trueOption() {return $('//li[@role="option"]//span[text()="True"]')}
    get addPropertyButton() {return $('//button//span[text()="Add"]')}
    get fieldPropertySaveButton() {return $('//button//span[text()="Save"]')}

    // ===== QUICK CONFIG =====
     
    get quickConfigTab() {return $('//span[normalize-space()="Quick Config"]')}
    get tableWrapper() {return $('//div[contains(@class,"p-datatable-wrapper")]')}
    get saveBtn() {return $('//div[contains(@class,"save-icon") and normalize-space()="Save"]')}
    // get row by field name
    row(field: string) {return $(`//tr[.//td[contains(@class,"p-sticky-column")]//*[contains(normalize-space(.),"${field}")]]`)}
    // get toggle inside row by column index
    toggle(field: string, col: number) {
    return $(
        `//tr[.//td[contains(@class,"p-sticky-column")]//*[contains(normalize-space(.),"${field}")]]
         /td[${col}]
         //p-inputswitch`)}

    // ===== INSTANCE NAME =====

    get instanceIcon() {return $('//i[contains(@class,"vz-icon-instance")]')}
    get instanceNameInput() {return $('//input[@placeholder="Please enter"]')}
    get instanceDoneBtn() {return $('//button[normalize-space()="Done"]')}
    get instanceModal() {return $('//div[contains(@class,"p-sidebar") or contains(@class,"p-dialog")]')}

    // ===== REGISTER DATASET =====
 
    get registerIcon() {return $('//i[contains(@class,"vz-icon-register")]')}
    get registerModal() {return $('//div[contains(@class,"p-sidebar") or contains(@class,"p-dialog")]')}
    get displayNameInput() {return $('#displayName')}
    get shortNameInput() {return $('#shortname')}
    get defaultColumnDropdown() {return $('//p-dropdown')}
    get dropdownOptions() {return $$('//li[@role="option"]')}
    get registerBtn() {return $('//button[normalize-space()="Register"]')}

    // ===== DOWNLOAD FEATURE =====

    get downloadIcon() {return $('//i[contains(@class,"vz-icon-download")]')}
    get excelOption() {return $('//li[@role="menuitem"]//*[contains(text(),"EXCEL")]')}
    get jsonOption() {return $('//li[@role="menuitem"]//*[contains(text(),"JSON")]')}
    get downloadMenu() {return $('//ul[contains(@class,"p-menu-list")]')}

    // ===== GEN AI FEATURE =====

    get genAIIcon() {return $('//img[@alt="Zena AI"]')}
    get genAIModal() {return $('//div[contains(@class,"p-sidebar") or contains(@class,"p-dialog")]')}
    get genAITextarea() {return $('//textarea')}
    get generateBtn() {return $('//button[normalize-space()="Generate"]')}
    get zenaPromptInput() {return $('div.chat-input')}
    get zenaSendBtn() {return $('button.send-button')}
    get applyChangesBtn() {return $('//button[contains(.,"Apply changes")]')}
    get clearChatHistory() {return $('//*[contains(text(),"Clear Chat History")]')}

    // ===== DELETE FORM =====

    get deleteIcon() {return $('//i[contains(@class,"vz-icon-trash")]')}
    get deleteConfirmModal() {return $('//div[contains(@class,"p-dialog")]')}
    get yesRemoveBtn() {return $('//button[contains(@class,"p-confirm-dialog-accept")]')}

    // ===== IMPORT FORM =====
    get importIcon() {return $('//i[contains(@class,"vz-icon-upload")]')}
    get uploadInput() {return $('//input[@type="file"]')}
    get updateBtn() {return $('//button[contains(@class,"done")]')}

     // ===== BUTTONS =====
    get undeployOption() {return $('//span[normalize-space()="Undeploy"]')}
    get inactiveStatus() {return $('//div[contains(@class,"status") and contains(text(),"Inactive")]')}
    get saveAsDraftBtn() {return $('//button[contains(@class,"p-splitbutton-defaultbutton")]')}
    get draftStatus() {return $('//div[contains(@class,"status") and contains(text(),"Draft")]')}


    // =========================================================
    // METHODS
    // =========================================================

    async validateAndReady() {

        await browser.waitUntil(
            async () => !(await this.sidebarContainer.isDisplayed().catch(() => false)),
            { timeout: 20000 }
        )
        await this.splitArrowBtn.waitForClickable({ timeout: 60000 })
        await this.splitArrowBtn.click()

        const validate = await $('//span[normalize-space()="Validate & Save"]')
        await validate.waitForClickable({ timeout: 60000 })
        await validate.click()

        await browser.waitUntil(
            async () => await this.readyStatus.isDisplayed(),
            { timeout: 60000 }
        )
    }

    // =========================================================

    async createBuilderForm(title: string) {

        await this.createFormBtn.waitForDisplayed({ timeout: 60000 })
        await this.createFormBtn.click()

        await this.titleInput.waitForDisplayed({ timeout: 60000 })
        await this.titleInput.setValue(title)

        await this.formBuilderBtn.click()
        await this.createBtn.click()

        await this.builderCanvasText.waitForDisplayed({ timeout: 60000 })
    }

    // =========================================================

    async addTextFieldAndValidate(name: string, label: string, display: string) {

        await this.textIcon.waitForClickable({ timeout: 60000 })
        await this.textIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })
        await this.fieldNameInput.setValue(name)
        await this.fieldLabelInput.setValue(label)
        await this.fieldDisplayNameInput.setValue(display)

        await this.propertyDoneBtn.click()

        await this.validateAndReady()
    }

    // =========================================================

    async addIntegerFieldAndValidate() {

        await this.integerIcon.waitForClickable({ timeout: 60000 })
        await this.integerIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })
        await this.fieldNameInput.setValue("age")
        await this.fieldLabelInput.setValue("Enter your Age")

        await this.validationAccordion.scrollIntoView()
        await this.validationAccordion.click()

        await this.constraintInput.waitForDisplayed({ timeout: 60000 })
        await this.constraintInput.setValue(".>=18")

        await this.propertyDoneBtn.click()

        await this.validateAndReady()
    }

    // =========================================================

    async addDateFieldWithHint() {

        const dateIcon = $('//i[contains(@class,"calendar")]')
        await dateIcon.waitForClickable({ timeout: 60000 })
        await dateIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })
        await this.fieldNameInput.setValue("date_" + Date.now())
        await this.fieldLabelInput.setValue("Select Date of Joining")

        const hintAccordion = await $('//span[normalize-space()="Hint"]')
        await hintAccordion.scrollIntoView()
        await hintAccordion.click()

        const hintInput = await $('//input[@placeholder="Enter value"]')
        await hintInput.setValue("Select date")

        await this.propertyDoneBtn.click()

        await this.validateAndReady()
    }

    // =========================================================

    async addDecimalFieldAndValidate() {
        
        await this.decimalIcon.waitForClickable({ timeout: 60000 })
        await this.decimalIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })
        await this.fieldNameInput.setValue("percentage")
        await this.fieldLabelInput.setValue("Previous Attendance Percentage")

        await this.validationAccordion.scrollIntoView()
        await this.validationAccordion.click()

       const toggle = await $('//p-inputswitch')
       await toggle.waitForClickable({ timeout: 60000 })
       await browser.execute(el => el.click(), toggle)

       await this.propertyDoneBtn.scrollIntoView()
       await this.propertyDoneBtn.waitForDisplayed({ timeout: 60000 })
       await browser.execute(el => el.click(), await this.propertyDoneBtn)

       await browser.waitUntil(
        async () => !(await this.sidebarContainer.isDisplayed().catch(() => false)),
        { timeout: 20000, timeoutMsg: 'Decimal sidebar not closed' })

       await this.validateAndReady()
    }

    // =========================================================

    async configureChoices() {
        
        await this.choicesIcon.waitForClickable({ timeout: 60000 })
        await this.choicesIcon.click()

        await this.sidebarContainer.waitForDisplayed({ timeout: 60000 })

        const blocks = await $$('//div[contains(@class,"add-value")]')
        await blocks[0].click()

        const listName = await $('//input[@formcontrolname="listName"]')
        await listName.waitForDisplayed({ timeout: 60000 })
        await listName.setValue('subject')

        const items = ['maths', 'physics', 'chemistry']

        for (const item of items) {
            const blocks = await $$('//div[contains(@class,"add-value")]')
            await blocks[1].click()

        const lastNameInput = await $('(//input[@formcontrolname="itemName"])[last()]')
        const lastLabelInput = await $('(//input[@formcontrolname="itemLabel"])[last()]')

        await lastNameInput.waitForDisplayed({ timeout: 60000 })
        await lastNameInput.setValue(item)

        await lastLabelInput.setValue(item)}

        const confirm = await $('//button[normalize-space()="Confirm"]')
        await confirm.click()

        const done = await $('//button[contains(@class,"done")]')
        await done.click()

        await browser.waitUntil(
        async () => !(await this.sidebarContainer.isDisplayed().catch(() => false)),
        { timeout: 20000 })

        await this.validateAndReady()
    }

    // =========================================================

    async addSelectOneFieldAndValidate() {
        
        await browser.keys(['Escape'])
        await browser.pause(500)

        await this.selectOneIcon.waitForClickable({ timeout: 60000 })
        await this.selectOneIcon.click()
        
        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })

        await this.fieldNameInput.setValue("select_subject")
        await this.fieldLabelInput.setValue("Select Core Subject")

        //Open List Of Values
        await this.listOfValuesAccordion.scrollIntoView({ block: 'center' })
        await this.listOfValuesAccordion.waitForClickable({ timeout: 60000 })
        await this.listOfValuesAccordion.click()

        // Data source
        await this.dataSourceDropdown.waitForDisplayed({ timeout: 60000 })
        await browser.execute(el => el.click(), await this.dataSourceDropdown)

        await this.formChoicesOption.waitForDisplayed({ timeout: 60000 })
        await browser.execute(el => el.click(), await this.formChoicesOption)

        await browser.waitUntil(
        async () => await this.choiceListDropdown.isExisting(),
        { timeout: 20000 })

        await this.choiceListDropdown.scrollIntoView({ block: 'center' })
        await browser.pause(500)

        await browser.execute(el => el.click(), await this.choiceListDropdown)
        await this.subjectListOption.waitForDisplayed({ timeout: 20000 })
        await browser.execute(el => el.click(), await this.subjectListOption)

        await browser.execute(el => el.click(), await this.propertyDoneBtn)

        await browser.waitUntil(
        async () => !(await this.fieldNameInput.isDisplayed()),
        { timeout: 20000 })

        await this.validateAndReady()
    }

    // =========================================================

    async addMultiSelectFieldAndValidate() {
        
        const doneBtn = $('//button[.//span[text()="Done"]]')
        if (await doneBtn.isDisplayed().catch(() => false)) {
            await doneBtn.scrollIntoView()
            await browser.execute(el => el.click(), await doneBtn)

        await browser.waitUntil(
            async () => !(await doneBtn.isDisplayed().catch(() => false)),
            { timeout: 20000 })}

        await browser.keys(['Escape'])
        await browser.pause(300)

        await this.multiSelectIcon.waitForClickable({ timeout: 60000 })
        await this.multiSelectIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })
        await this.fieldNameInput.setValue("multi_subject")
        await this.fieldLabelInput.setValue("Other Subjects")

        await this.listOfValuesAccordion.scrollIntoView({ block: 'center' })
        await this.listOfValuesAccordion.waitForClickable({ timeout: 60000 })
        await this.listOfValuesAccordion.click()

        // datasource
        await this.dataSourceDropdown.scrollIntoView({ block: 'center' })
        await this.dataSourceDropdown.click()

        await this.formChoicesOption.waitForDisplayed({ timeout: 20000 })
        await this.formChoicesOption.click()

        // choice list
        await this.choiceListDropdown.scrollIntoView({ block: 'center' })
        await this.choiceListDropdown.click()

        await this.subjectListOption.waitForDisplayed({ timeout: 20000 })
        await this.subjectListOption.click()

        await this.propertyDoneBtn.scrollIntoView()
        await browser.execute(
            el => el.click(),
            await this.propertyDoneBtn )

        await browser.waitUntil(
        async () => !(await this.propertyDoneBtn.isDisplayed().catch(() => false)),
        { timeout: 20000 })

        await this.splitArrowBtn.waitForClickable({ timeout: 60000 })
        await this.splitArrowBtn.click()

        const validate = $('//span[normalize-space()="Validate & Save"]')
        await validate.waitForClickable({ timeout: 60000 })
        await validate.click()
        await this.readyStatus.waitForDisplayed({ timeout: 90000 })
    }

    // =========================================================

    async addTimeFieldAndValidate() {
        
        await this.timeIcon.waitForClickable({ timeout: 60000 })
        await this.timeIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })
        await this.fieldNameInput.setValue('time_' + Date.now())

        await this.fieldLabelInput.setValue('Preferred Time')

        await browser.execute(() => {
            const panel = document.querySelector('.p-sidebar-content')
            if (panel) panel.scrollTop = panel.scrollHeight})

        await browser.pause(1000)

        await this.timeDescInput.waitForDisplayed({ timeout: 60000 })
        await this.timeDescInput.setValue('Check-In time')

        await this.timeDefaultInput.setValue('10:30')

        await this.readOnlyToggle.click()

        await this.doneBtn.click()

        await browser.waitUntil(
            async () => !(await this.sidebarMask.isDisplayed()),{ timeout: 30000 })

        await this.validateAndReady()
    }

    // =========================================================

    async addDateTimeFieldAndValidate() {
        
        await this.dateTimeIcon.waitForClickable({ timeout: 60000 })
        await this.dateTimeIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })
        await this.fieldNameInput.setValue('datetime_' + Date.now())

        await this.fieldLabelInput.setValue('Preferred Date and Time')

        await browser.execute(() => {
            const panel = document.querySelector('.p-sidebar-content')
            if (panel) panel.scrollTop = panel.scrollHeight})

        await browser.pause(1000)

        await this.timeDescInput.waitForDisplayed({ timeout: 60000 })
        await this.timeDescInput.setValue('Check-In Date and Time')

        await this.timeDefaultInput.setValue('10:30')

        await this.readOnlyToggle.click()

        await this.doneBtn.click()

        await browser.waitUntil(
            async () => !(await this.sidebarMask.isDisplayed()),{ timeout: 30000 })

        await this.validateAndReady()
    }

    // =========================================================

    async addRepeatGroupFlow() {
        
        await this.integerIcon.waitForClickable({ timeout: 60000 })
        await this.integerIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })

        const intName = 'count_' + Date.now()

        await this.fieldNameInput.setValue(intName)
        await this.fieldLabelInput.setValue('Subject Count')

        await this.doneBtn.click()

        await browser.waitUntil(
            async () => !(await this.sidebarMask.isDisplayed().catch(() => false)),
            { timeout: 30000 })

        await this.repeatGroupIcon.waitForClickable({ timeout: 60000 })
        await this.repeatGroupIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })

        await this.fieldNameInput.setValue('repeat_' + Date.now())
        await this.fieldLabelInput.setValue('Subject')

        await this.validationAccordion.click()

        await this.repeatCountInput.waitForDisplayed({ timeout: 60000 })
        await this.repeatCountInput.setValue('${' + intName + '}')

        await this.appearanceAccordion.click()

        await this.appearanceDropdown.click()
        await this.tableOption.waitForDisplayed({ timeout: 60000 })
        await this.tableOption.click()

        await this.autoShrinkToggle.click()

        await this.doneBtn.click()

        await browser.waitUntil(
            async () => !(await this.sidebarMask.isDisplayed().catch(() => false)),
            { timeout: 30000 })

        const repeatNode = $('//li[@aria-label="Subject"]//div[contains(@class,"p-treenode-content")]')

        await repeatNode.waitForDisplayed({ timeout: 60000 })

        await browser.execute(
            el => (el as HTMLElement).click(),
            await repeatNode)

        await browser.pause(1500)


        await this.textIcon.waitForClickable({ timeout: 60000 })
        await this.textIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })

        await this.fieldNameInput.setValue('subject_name')
        await this.fieldLabelInput.setValue('Subject Name')

        await this.doneBtn.click()

        await browser.waitUntil(
            async () => !(await this.sidebarMask.isDisplayed().catch(() => false)),
            { timeout: 30000 })

        await this.validateAndReady()

        const repeatGroupBlueDot = $('//li[@aria-label="Subject"]//div[contains(@class,"p-treenode-content")]')

        await repeatGroupBlueDot.waitForDisplayed({ timeout: 10000 })

        await browser.execute(
            el => el.click(),
            await repeatGroupBlueDot)

        await browser.pause(1000)

        await this.repeatGroupIcon.waitForClickable({ timeout: 60000 })
        await this.repeatGroupIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })

        await this.fieldNameInput.setValue('empty_repeat_' + Date.now())
        await this.fieldLabelInput.setValue('Empty Repeat Group')

        await this.doneBtn.click()

        await browser.waitUntil(
            async () => !(await this.sidebarMask.isDisplayed().catch(() => false)),
            { timeout: 30000 })

        await this.validateAndReady()

        const validationTitle = $('//*[contains(text(),"Form Validation Failed")]')

        await validationTitle.waitForDisplayed({ timeout: 10000 })

        await expect(validationTitle).toHaveText('Form Validation Failed')

        const okBtn = $('//button[contains(@class,"p-confirm-dialog-accept")]')

        await okBtn.waitForDisplayed({ timeout: 10000 })

        await browser.pause(1000)

        await browser.execute(
            el => el.click(),
            await okBtn)

        const deleteIcon = $('(//i[contains(@class,"pi-times")])[last()]')

        await deleteIcon.waitForClickable({ timeout: 10000 })
        await deleteIcon.click()

        const yesRemoveBtn = $('//button[contains(@class,"p-confirm-dialog-accept")]')

        await yesRemoveBtn.waitForClickable({ timeout: 10000 })
        await yesRemoveBtn.click()

        await browser.pause(1000)

        await this.validateAndReady()
    }

    // =========================================================

    async addAcknowledgeField() {
        
        await this.acknowledgeIcon.waitForClickable({ timeout: 60000 })
        await this.acknowledgeIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 60000 })

        await this.fieldNameInput.setValue('ack_' + Date.now())
        await this.fieldLabelInput.setValue('Acceptance')

        await this.timeDefaultInput.waitForDisplayed({ timeout: 60000 })
        await this.timeDefaultInput.setValue('Continue')

        await this.doneBtn.click()

        await browser.waitUntil(
        async () => !(await this.sidebarMask.isDisplayed()),
        { timeout: 30000 })

        await this.validateAndReady()
    }

    // =========================================================

    async addMediaField(type: 'audio' | 'video' | 'image' | 'file', name: string, label: string) {
        
        if (type === 'audio') await this.audioIcon.click()
        if (type === 'video') await this.videoIcon.click()
        if (type === 'image') await this.imageIcon.click()
        if (type === 'file')  await this.fileIcon.click()

        await this.fieldNameInput.waitForDisplayed({ timeout: 10000 })

        await this.fieldNameInput.setValue(name)
        await this.fieldLabelInput.setValue(label)

        await this.doneBtn.click()

        await browser.waitUntil(
        async () => !(await this.sidebarMask.isDisplayed()),
        { timeout: 30000 })

        await this.validateAndReady()
    }

    // =========================================================

    async addGeoFields() {

        // ---------- GEO POINT ----------
       await this.geoPointIcon.waitForDisplayed({ timeout: 20000 })
       await this.geoPointIcon.click()

       await this.fieldNameInput.waitForDisplayed()
       await this.fieldNameInput.setValue('geoPoint')

       await this.fieldLabelInput.setValue('Geo Point')

       await this.doneBtn.click()


       // ---------- GEO TRACE ----------
       await this.geoTraceIcon.waitForDisplayed({ timeout: 20000 })
       await this.geoTraceIcon.click()

       await this.fieldNameInput.waitForDisplayed()
       await this.fieldNameInput.setValue('geoTrace')

       await this.fieldLabelInput.setValue('Geo Trace')

       await this.doneBtn.click()


       // ---------- GEO SHAPE ----------
       await this.geoShapeIcon.waitForDisplayed({ timeout: 20000 })
       await this.geoShapeIcon.click()

       await this.fieldNameInput.waitForDisplayed()
       await this.fieldNameInput.setValue('geoShape')

       await this.fieldLabelInput.setValue('Geo Shape')

       await this.doneBtn.click()
       await this.validateAndReady()

    }
    
    // =========================================================

    async addCalculateAndNoteFields() {

       await this.calculateIcon.waitForClickable({ timeout: 10000 })
       await this.calculateIcon.click()

       await this.fieldNameInput.setValue('current_time')

       await this.expressionsAccordion.waitForClickable({ timeout: 5000 })
       await this.expressionsAccordion.click()

       await this.expressionInput.waitForDisplayed({ timeout: 5000 })
       await this.expressionInput.setValue('now()')

       await this.doneBtn.click()


       // ===== NOTE FIELD =====
       await this.noteIcon.waitForClickable({ timeout: 10000 })
       await this.noteIcon.click()

       await this.fieldNameInput.setValue('note_time')
       await this.fieldLabelInput.setValue('Current Time: ${current_time}')

       await this.doneBtn.click()
       await this.validateAndReady()

    }

    // =========================================================

    async deployFormAndMakeActive() {

       await this.splitArrowBtn.waitForClickable({ timeout: 60000 })
       await this.splitArrowBtn.click()

       const deploy = $('//span[normalize-space()="Deploy"]')
       await deploy.waitForClickable({ timeout: 60000 })
       await deploy.click()

       const activeStatus = $('//div[contains(@class,"status") and contains(@class,"active")]')

       await browser.waitUntil(
        async () => await activeStatus.isDisplayed(),
        {timeout: 60000,timeoutMsg: 'Form not moved to ACTIVE state after deploy'})
    }

    // =========================================================

    
    async openDataRecordsPageAndFinishTest() {

       await this.dataTab.waitForDisplayed({ timeout: 60000 })
       await browser.execute(el => el.click(), await this.dataTab)

       const table = $('//div[contains(@class,"p-datatable")]')
       await table.waitForDisplayed({ timeout: 60000 })

       await browser.waitUntil(
        async () => {
            const loader = await $('//div[contains(@class,"loading")]')
            const visible = await loader.isDisplayed().catch(() => false)
            return !visible},
        { timeout: 60000 })

        await browser.pause(2000)
    }

    // =========================================================

    async allocateFormToUserAndVerify() {

       await this.allocationTab.waitForDisplayed({ timeout: 60000 })
       await browser.execute(el => el.click(), await this.allocationTab)

       await this.allocateBtn.waitForDisplayed({ timeout: 60000 })

       await this.allocateBtn.click()

       await this.firstUserPlusBtn.waitForClickable({ timeout: 60000 })
       await this.firstUserPlusBtn.click()

       await this.saveAllocationBtn.waitForClickable({ timeout: 60000 })
       await this.saveAllocationBtn.click()
       await this.allocatedCard.waitForDisplayed({ timeout: 60000 })

    }

    // =========================================================

    async configureAllocationPermission() { 
    
        await this.allocationCheckbox.waitForClickable({ timeout: 60000 }) 
        await this.allocationCheckbox.click() 
       
        await this.generalIcon.waitForClickable({ timeout: 60000 }) 
        await this.generalIcon.click() 

        await this.permissionSidebar.waitForDisplayed({ timeout: 60000 }) 
        await this.customRoleDropdown.click() 
           
        await this.enumeratorOption.waitForDisplayed({ timeout: 60000 }) 
        await this.enumeratorOption.click() 

        await this.createPermissionsToggle.click() 
        await this.createAllocationsToggle.click() 
        await this.hideFormToggle.click() 

        await this.mobileAccessDropdown.click() 
        await this.searchOnlineOfflineOption.waitForDisplayed({ timeout: 60000 }) 
        await this.searchOnlineOfflineOption.click() 

        await this.permissionSaveButton.waitForClickable({ timeout: 60000 }) 
        await this.permissionSaveButton.click() 
        await browser.waitUntil( async () => 
            !(await this.permissionSidebar.isDisplayed().catch(() => false)), { timeout: 60000 } ) 
    }

    // =========================================================

    async configureViewPermissionScope() {

       await this.allocationCheckbox.waitForClickable({ timeout: 60000 })
       await this.allocationCheckbox.click()

       await this.viewPermissionIcon.waitForClickable({ timeout: 60000 })
       await this.viewPermissionIcon.click()

       await this.scopeDropdownBox.waitForDisplayed({ timeout: 60000 })

       await this.scopeDropdownBox.click()

       await this.ownRecordsOption.waitForDisplayed({ timeout: 60000 })
       await this.ownRecordsOption.click()

       await this.permissionSaveButton.waitForClickable({ timeout: 60000 })
       await this.permissionSaveButton.click()

       await browser.waitUntil(
        async () => !(await this.scopeDropdownBox.isDisplayed().catch(() => false)),
        { timeout: 60000 })
    }

    // =========================================================

    async editPermissionOwnRecords() {

       await this.allocationCheckbox.waitForClickable({ timeout: 15000 })
       await this.allocationCheckbox.click()

       await browser.pause(800)

       await this.editPermissionIcon.waitForClickable({ timeout: 15000 })
       await this.editPermissionIcon.click()

       await this.scopeDropdownBox.waitForDisplayed({ timeout: 20000 })

       await browser.pause(1000)

       await this.scopeDropdownBox.waitForClickable({ timeout: 15000 })
       await this.scopeDropdownBox.click()

       await this.ownRecordsOption.waitForDisplayed({ timeout: 15000 })
       await this.ownRecordsOption.click()

       await browser.pause(500)

       await this.permissionSaveButton.waitForClickable({ timeout: 15000 })
       await this.permissionSaveButton.click()
    }

    // =========================================================

    async setOfflineSyncOwnRecordsScope() {

       await browser.pause(1500)

       const card = await $('//div[contains(@class,"allocation")]')
       await card.moveTo()

       const checkbox = await $('//p-checkbox//div[contains(@class,"p-checkbox-box")]')

       await checkbox.scrollIntoView()
       await browser.pause(500)

       await browser.execute(el => el.click(), checkbox)

       await this.offlineSyncIcon.waitForClickable({ timeout: 20000 })
       await this.offlineSyncIcon.click()

       await this.scopeDropdownBox.waitForDisplayed({ timeout: 20000 })

       await this.scopeDropdownBox.click()

       await this.ownRecordsOption.waitForDisplayed({ timeout: 20000 })
       await this.ownRecordsOption.click()

       await this.permissionSaveButton.waitForClickable({ timeout: 20000 })
       await this.permissionSaveButton.click()
    }

    // =========================================================

    async setFieldPropertyAutoDisplayEditableTrue() {

       await browser.execute(() => document.body.click())
       await browser.keys(['Escape'])
       await browser.pause(500)

       const checkbox = await this.allocationCheckbox
       await checkbox.waitForDisplayed({ timeout: 20000 })
       await checkbox.scrollIntoView()
       await browser.execute(el => el.click(), checkbox)

       await browser.pause(800)

       await this.fieldPropertiesIcon.waitForClickable({ timeout: 20000 })
       await this.fieldPropertiesIcon.click()

       await this.fieldPropertiesModal.waitForDisplayed({ timeout: 20000 })
       await browser.pause(800)

       const box = await this.emptyFieldPropertyBox
       await box.waitForDisplayed({ timeout: 20000 })
       await browser.execute(el => el.click(), box)

       await browser.pause(500)

       await this.selectFieldDropdown.waitForClickable({ timeout: 15000 })
       await this.selectFieldDropdown.click()

       await this.autoDisplayOption.waitForDisplayed({ timeout: 15000 })
       await this.autoDisplayOption.click()

       await browser.pause(500)

       await this.propertyDropdown.waitForClickable({ timeout: 15000 })
       await this.propertyDropdown.click()

       await this.editableOption.waitForDisplayed({ timeout: 15000 })
       await this.editableOption.click()

       await browser.pause(500)

       await this.valueDropdown.waitForClickable({ timeout: 15000 })
       await this.valueDropdown.click()

       await this.trueOption.waitForDisplayed({ timeout: 15000 })
       await this.trueOption.click()

       await browser.pause(500)

       await this.fieldPropertySaveButton.waitForClickable({ timeout: 15000 })
       await this.fieldPropertySaveButton.click()
       await browser.waitUntil(
        async () => !(await this.fieldPropertiesModal.isDisplayed().catch(() => false)),
        { timeout: 20000 })

    }

    // =========================================================

    async setToggle(field: string, col: number, enable: boolean) {

       const row = this.row(field)
       await row.waitForDisplayed({ timeout: 10000 })

       const tg = this.toggle(field, col)
       await tg.waitForExist({ timeout: 10000 })

       const cls = (await tg.getAttribute('class')) || ""
       const isOn = cls.includes('p-inputswitch-checked')
 
        if (isOn !== enable) {
        await tg.click() }
    }

    // =========================================================

    async scrollRight(px: number) {
        
        const wrap = await this.tableWrapper

        await browser.execute(
            (el: HTMLElement, x: number) => { el.scrollLeft = x },
            wrap,
            px)

        await browser.pause(600)
    }

    // =========================================================

    async configureFieldQuick(field: string) {
        
        await this.setToggle(field, 2, true) // Searchable
        await this.setToggle(field, 3, true) // QR
        await this.setToggle(field, 4, true) // Obscure
        await this.setToggle(field, 5, true) // Required
        await this.setToggle(field, 6, true) // ReadOnly
        await this.setToggle(field, 7, true) // Editable

        await this.scrollRight(1200)

        await this.setToggle(field, 8, true) // Hide Group Label
        await this.setToggle(field, 9, true) // Geo Tag
        await this.setToggle(field, 10, true) // Auto Select
        await this.setToggle(field, 11, true) // Auto Shrink
    }

    // =========================================================

    async saveQuickConfigStable() {
        
        const wrap = await this.tableWrapper

        await browser.execute(
            (el: HTMLElement) => { el.scrollLeft = 0 },wrap)

        await browser.pause(700)

        await browser.waitUntil(async () => {
        return await this.saveBtn.isExisting() }, { timeout: 30000 })

        await this.saveBtn.scrollIntoView()
        await this.saveBtn.waitForDisplayed({ timeout: 30000 })

        await browser.execute((el: HTMLElement) => el.click(), await this.saveBtn)
        await browser.pause(2000)
    }

    // =========================================================

    async configureQuickConfigFull() {
        
        await this.quickConfigTab.waitForClickable({ timeout: 30000 })
        await this.quickConfigTab.click()

        await this.tableWrapper.waitForDisplayed({ timeout: 30000 })

        await browser.execute((el: HTMLElement) => {
            el.scrollTop = 0
            el.scrollLeft = 0}, 
        await this.tableWrapper)

        await browser.pause(1000)

        await this.configureFieldQuick("Auto Label")
        await this.configureFieldQuick("Enter your Age")
        await this.configureFieldQuick("Select Date of Joining")
        await this.configureFieldQuick("Previous Attendance Percentage")
        await this.configureFieldQuick("Select Core Subject")
        await this.configureFieldQuick("Other Subjects")

        await this.saveQuickConfigStable()
    }

    // =========================================================

    async setInstanceName(value: string) {

        await this.instanceIcon.waitForClickable({ timeout: 60000 })
        await this.instanceIcon.click()
        await this.instanceModal.waitForDisplayed({ timeout: 60000 })

        await this.instanceNameInput.waitForDisplayed({ timeout: 60000 })

        await this.instanceNameInput.clearValue()
        await this.instanceNameInput.setValue(value)

        await this.instanceDoneBtn.waitForClickable({ timeout: 60000 })
        await this.instanceDoneBtn.click()

        await browser.waitUntil(
        async () => !(await this.instanceModal.isDisplayed().catch(() => false)),
        { timeout: 20000 } )
    }

    // =========================================================

    async registerDataset(display: string, short: string, column: string) {
        
        await this.registerIcon.waitForClickable({ timeout: 60000 })
        await this.registerIcon.click()

        await this.registerModal.waitForDisplayed({ timeout: 60000 })

        await this.displayNameInput.waitForDisplayed({ timeout: 60000 })
        await this.displayNameInput.setValue(display)

        await this.shortNameInput.setValue(short)

        await this.defaultColumnDropdown.waitForClickable({ timeout: 60000 })
        await this.defaultColumnDropdown.click()

        const options = await this.dropdownOptions
        for (const opt of options) {
            const text = await opt.getText()
            if (text.trim() === column) {
                await opt.click()
                break} }

        await this.registerBtn.waitForClickable({ timeout: 60000 })
        await this.registerBtn.click()

        await browser.waitUntil(
        async () => !(await this.registerModal.isDisplayed().catch(() => false)),
        { timeout: 30000 } )
    }

    // =========================================================

    async downloadExcelAndJson() {

        await this.downloadIcon.waitForClickable({ timeout: 60000 })
        await this.downloadIcon.click()

        await this.downloadMenu.waitForDisplayed({ timeout: 20000 })

        await this.excelOption.waitForClickable({ timeout: 20000 })
        await this.excelOption.click()

        await browser.pause(2000)

        await this.downloadIcon.waitForClickable({ timeout: 60000 })
        await this.downloadIcon.click()

        await this.downloadMenu.waitForDisplayed({ timeout: 20000 })

        await this.jsonOption.waitForClickable({ timeout: 20000 })
        await this.jsonOption.click()

        await browser.pause(2000)
    }

    // =========================================================

    async generateFieldUsingZenaAI(prompt: string) {
        
        await this.genAIIcon.waitForClickable({ timeout: 60000 })
        await this.genAIIcon.click()

        await this.zenaPromptInput.waitForDisplayed({ timeout: 60000 })
        await this.zenaPromptInput.click()

        await browser.keys(prompt)

        await this.zenaSendBtn.waitForClickable({ timeout: 60000 })
        await this.zenaSendBtn.click()

        await this.applyChangesBtn.waitForDisplayed({ timeout: 90000 })
        await this.applyChangesBtn.click()

        await browser.waitUntil(
            async () => {
                const applied = await $('//*[contains(text(),"Applied")]') 
                   return await applied.isDisplayed().catch(() => false)},
                   {timeout: 90000, timeoutMsg: 'Changes were not applied'})

        await this.clearChatHistory.waitForClickable({ timeout: 30000 })
        await this.clearChatHistory.click()

    }

    // =========================================================

    async deleteFormAndConfirm() {
        
        await this.deleteIcon.waitForClickable({ timeout: 60000 })
        await this.deleteIcon.click()

        await this.deleteConfirmModal.waitForDisplayed({ timeout: 60000 })

        await this.yesRemoveBtn.waitForClickable({ timeout: 60000 })
        await this.yesRemoveBtn.click()

        await browser.waitUntil(
        async () => !(await this.deleteConfirmModal.isDisplayed().catch(() => false)),
        { timeout: 30000 } )

    }

    // =========================================================

    async deleteFormAndVerify() {
        
        const deleteIcon = $('//i[@ptooltip="Delete"]')

        await deleteIcon.waitForClickable({ timeout: 10000 })
        await deleteIcon.click()

        const deletePopup = $('//div[@role="alertdialog"]')

        await deletePopup.waitForDisplayed({ timeout: 10000 })
        await expect(deletePopup).toBeDisplayed()

        const yesRemoveBtn = $('//button[contains(@class,"p-confirm-dialog-accept")]')

        await yesRemoveBtn.waitForDisplayed({ timeout: 10000 })

        await browser.execute(
            el => el.click(),
            await yesRemoveBtn)

        await browser.pause(2000)

        await browser.waitUntil(
            async () =>
                !(await browser.getUrl()).includes('/form-builder'),
            {
                timeout: 30000,
                timeoutMsg: 'Form was not deleted'
            })
    }

    // =========================================================

    async importFormFromXlsx(filePath: string) {
        
        await this.importIcon.waitForClickable({ timeout: 10000 })
        await this.importIcon.click()
     
        const remoteFile = await browser.uploadFile(filePath)

        await this.uploadInput.waitForExist({ timeout: 10000 })
        await this.uploadInput.setValue(remoteFile)

        await this.updateBtn.waitForClickable({ timeout: 10000 })
        await this.updateBtn.click()

        await browser.pause(4000)
    }

    // =========================================================

    async undeployAndSaveAsDraft() {
        
        await this.splitArrowBtn.waitForClickable({ timeout: 30000 })
        await this.splitArrowBtn.click()

        await this.undeployOption.waitForClickable({ timeout: 10000 })
        await this.undeployOption.click()

        await this.inactiveStatus.waitForDisplayed({ timeout: 30000 })

        await expect(this.inactiveStatus).toBeDisplayed()

        await expect(this.inactiveStatus).toHaveText(
            expect.stringContaining('Inactive'))

        await this.saveAsDraftBtn.waitForClickable({ timeout: 30000 })
        await this.saveAsDraftBtn.click()

        await this.draftStatus.waitForDisplayed({ timeout: 30000 })
    
    }
}

export default new FormPage()