describe('Automation Practice Form - DemoQA', () => {
  beforeEach(() => {
    cy.visit('https://demoqa.com/automation-practice-form')
  })

  it('TC-01: Fill and Submit Student Registration Form', () => { 
    // Input First Name
    cy.get('#firstName').type('Riani');

    // Input Last Name
    cy.get('#lastName').type('Putriana');

    // Input Email
    cy.get('#userEmail').type('rianip@gmail.com');

    // Choose Gender
    cy.get('label[for="gender-radio-2"]').click();

    // Input User Number
    cy.get('#userNumber').type('0812345678');

    // Input Subjects
    cy.get('#subjectsInput').type('Chemistry{enter}');

    // Input Date of Birth
    cy.get('#dateOfBirthInput').click();
    cy.get('.react-datepicker__month-select').select('April');
    cy.get('.react-datepicker__year-select').select('2000');
    cy.get('.react-datepicker__day--016').click();

    // Hobbies (Checkbox)
    cy.get('label[for="hobbies-checkbox-3"]').click();

    // Upload Picture
    cy.get('#uploadPicture').selectFile('cypress/fixtures/Image.png');

    // Input Current Address
    cy.get('#currentAddress').type('Jl Sukahati, Tangerang');

    // Choose State
    cy.get('#state').click();
    cy.get('#react-select-3-input').type('NCR{enter}');

    // Choose City
    cy.get('#city').click();
    cy.get('#react-select-4-input').type('Delhi{enter}');

    // Submit Student Registration Form
    cy.get('#submit').scrollIntoView().click({ force: true })


    // Assertions - Modal appears
    cy.get('.modal-content').should('be.visible')
    cy.get('#example-modal-sizes-title-lg')
      .should('contain.text', 'Thanks for submitting the form')

    // Validate submitted data
    cy.get('td').contains('Student Name').next()
      .should('contain.text', 'Riani Putriana')

    cy.get('td').contains('Student Email').next()
      .should('contain.text', 'rianip@gmail.com')

    cy.get('td').contains('Gender').next()
      .should('contain.text', 'Female')

    cy.get('td').contains('Mobile').next()
      .should('contain.text', '0812345678')

    cy.get('td').contains('Date of Birth').next()
      .should('contain.text', '16 April,2000')

    cy.get('td').contains('Subjects').next()
      .should('contain.text', 'Chemistry')

    cy.get('td').contains('Hobbies').next()
      .should('contain.text', 'Music')

    cy.get('td').contains('Picture').next()
      .should('contain.text', 'Image.png')
  
    cy.get('td').contains('Address').next()
      .should('contain.text', 'Jl Sukahati, Tangerang')
    
    cy.get('td').contains('State and City').next()
      .should('contain.text', 'NCR Delhi')
  })

  it('TC-02: Submit without upload picture', () => {
    // Input First Name
    cy.get('#firstName').type('Riani');

    // Input Last Name
    cy.get('#lastName').type('Putriana');

    // Input Email
    cy.get('#userEmail').type('rianip@gmail.com');

    // Choose Gender
    cy.get('label[for="gender-radio-2"]').click();

    // Input User Number
    cy.get('#userNumber').type('0812345678');

    // Input Subjects
    cy.get('#subjectsInput').type('Chemistry{enter}');

    // Input Date of Birth
    cy.get('#dateOfBirthInput').click();
    cy.get('.react-datepicker__month-select').select('April');
    cy.get('.react-datepicker__year-select').select('2000');
    cy.get('.react-datepicker__day--016').click();

    // Hobbies (Checkbox)
    cy.get('label[for="hobbies-checkbox-3"]').click();

    // Input Current Address
    cy.get('#currentAddress').type('Jl Sukahati, Tangerang');

    // Choose State
    cy.get('#state').click();
    cy.get('#react-select-3-input').type('NCR{enter}');

    // Choose City
    cy.get('#city').click();
    cy.get('#react-select-4-input').type('Delhi{enter}');

    // Submit Student Registration Form
    cy.get('#submit').scrollIntoView().click({ force: true })


    // Assertions - Modal appears
    cy.get('.modal-content').should('be.visible')
    cy.get('#example-modal-sizes-title-lg')
      .should('contain.text', 'Thanks for submitting the form')

    // Validate submitted data
    cy.get('td').contains('Student Name').next()
      .should('contain.text', 'Riani Putriana')

    cy.get('td').contains('Student Email').next()
      .should('contain.text', 'rianip@gmail.com')

    cy.get('td').contains('Gender').next()
      .should('contain.text', 'Female')

    cy.get('td').contains('Mobile').next()
      .should('contain.text', '0812345678')

    cy.get('td').contains('Date of Birth').next()
      .should('contain.text', '16 April,2000')

    cy.get('td').contains('Subjects').next()
      .should('contain.text', 'Chemistry')

    cy.get('td').contains('Hobbies').next()
      .should('contain.text', 'Music')
  
    cy.get('td').contains('Address').next()
      .should('contain.text', 'Jl Sukahati, Tangerang')
    
    cy.get('td').contains('State and City').next()
      .should('contain.text', 'NCR Delhi')
  })

it('TC-03: Select multiple hobbies', () => { 
    // Input First Name
    cy.get('#firstName').type('Riani');

    // Input Last Name
    cy.get('#lastName').type('Putriana');

    // Input Email
    cy.get('#userEmail').type('rianip@gmail.com');

    // Choose Gender
    cy.get('label[for="gender-radio-2"]').click();

    // Input User Number
    cy.get('#userNumber').type('0812345678');

    // Input Subjects
    cy.get('#subjectsInput').type('Chemistry{enter}');

    // Input Date of Birth
    cy.get('#dateOfBirthInput').click();
    cy.get('.react-datepicker__month-select').select('April');
    cy.get('.react-datepicker__year-select').select('2000');
    cy.get('.react-datepicker__day--016').click();

    // Hobbies (Checkbox)
    cy.get('label[for="hobbies-checkbox-1"]').click() 
    cy.get('label[for="hobbies-checkbox-3"]').click();


    // Upload Picture
    cy.get('#uploadPicture').selectFile('cypress/fixtures/Image.png');

    // Input Current Address
    cy.get('#currentAddress').type('Jl Sukahati, Tangerang');

    // Choose State
    cy.get('#state').click();
    cy.get('#react-select-3-input').type('NCR{enter}');

    // Choose City
    cy.get('#city').click();
    cy.get('#react-select-4-input').type('Delhi{enter}');

    // Submit Student Registration Form
    cy.get('#submit').scrollIntoView().click({ force: true })


    // Assertions - Modal appears
    cy.get('.modal-content').should('be.visible')
    cy.get('#example-modal-sizes-title-lg')
      .should('contain.text', 'Thanks for submitting the form')

    // Validate submitted data
    cy.get('td').contains('Student Name').next()
      .should('contain.text', 'Riani Putriana')

    cy.get('td').contains('Student Email').next()
      .should('contain.text', 'rianip@gmail.com')

    cy.get('td').contains('Gender').next()
      .should('contain.text', 'Female')

    cy.get('td').contains('Mobile').next()
      .should('contain.text', '0812345678')

    cy.get('td').contains('Date of Birth').next()
      .should('contain.text', '16 April,2000')

    cy.get('td').contains('Subjects').next()
      .should('contain.text', 'Chemistry')

    cy.get('td').contains('Hobbies').next()
      .should('contain.text', 'Music')

    cy.get('td').contains('Picture').next()
      .should('contain.text', 'Image.png')
  
    cy.get('td').contains('Address').next()
      .should('contain.text', 'Jl Sukahati, Tangerang')
    
    cy.get('td').contains('State and City').next()
      .should('contain.text', 'NCR Delhi')
  })

it('TC-04: Multiple subjects', () => { 
    // Input First Name
    cy.get('#firstName').type('Riani');

    // Input Last Name
    cy.get('#lastName').type('Putriana');

    // Input Email
    cy.get('#userEmail').type('rianip@gmail.com');

    // Choose Gender
    cy.get('label[for="gender-radio-2"]').click();

    // Input User Number
    cy.get('#userNumber').type('0812345678');

    // Input Subjects
    cy.get('#subjectsInput').type('Chemistry{enter}');
    cy.get('#subjectsInput').type('Maths{enter}')

    // Input Date of Birth
    cy.get('#dateOfBirthInput').click();
    cy.get('.react-datepicker__month-select').select('April');
    cy.get('.react-datepicker__year-select').select('2000');
    cy.get('.react-datepicker__day--016').click();

    // Hobbies (Checkbox)
    cy.get('label[for="hobbies-checkbox-1"]').click() 

    // Upload Picture
    cy.get('#uploadPicture').selectFile('cypress/fixtures/Image.png');

    // Input Current Address
    cy.get('#currentAddress').type('Jl Sukahati, Tangerang');

    // Choose State
    cy.get('#state').click();
    cy.get('#react-select-3-input').type('NCR{enter}');

    // Choose City
    cy.get('#city').click();
    cy.get('#react-select-4-input').type('Delhi{enter}');

    // Submit Student Registration Form
    cy.get('#submit').scrollIntoView().click({ force: true })


    // Assertions - Modal appears
    cy.get('.modal-content').should('be.visible')
    cy.get('#example-modal-sizes-title-lg')
      .should('contain.text', 'Thanks for submitting the form')

    // Validate submitted data
    cy.get('td').contains('Student Name').next()
      .should('contain.text', 'Riani Putriana')

    cy.get('td').contains('Student Email').next()
      .should('contain.text', 'rianip@gmail.com')

    cy.get('td').contains('Gender').next()
      .should('contain.text', 'Female')

    cy.get('td').contains('Mobile').next()
      .should('contain.text', '0812345678')

    cy.get('td').contains('Date of Birth').next()
      .should('contain.text', '16 April,2000')

    cy.get('td').contains('Subjects').next()
      .should('contain.text', 'Chemistry, Maths')

    cy.get('td').contains('Hobbies').next()
      .should('contain.text', 'Sport')

    cy.get('td').contains('Picture').next()
      .should('contain.text', 'Image.png')
  
    cy.get('td').contains('Address').next()
      .should('contain.text', 'Jl Sukahati, Tangerang')
    
    cy.get('td').contains('State and City').next()
      .should('contain.text', 'NCR Delhi')
  })

it('TC-05: Multiple hobbies and subjects', () => { 
    // Input First Name
    cy.get('#firstName').type('Riani');

    // Input Last Name
    cy.get('#lastName').type('Putriana');

    // Input Email
    cy.get('#userEmail').type('rianip@gmail.com');

    // Choose Gender
    cy.get('label[for="gender-radio-2"]').click();

    // Input User Number
    cy.get('#userNumber').type('0812345678');

    // Input Subjects
    cy.get('#subjectsInput').type('Chemistry{enter}');
    cy.get('#subjectsInput').type('Maths{enter}')

    // Input Date of Birth
    cy.get('#dateOfBirthInput').click();
    cy.get('.react-datepicker__month-select').select('April');
    cy.get('.react-datepicker__year-select').select('2000');
    cy.get('.react-datepicker__day--016').click();

    // Hobbies (Checkbox)
    cy.get('label[for="hobbies-checkbox-1"]').click() 
    cy.get('label[for="hobbies-checkbox-2"]').click() 

    // Upload Picture
    cy.get('#uploadPicture').selectFile('cypress/fixtures/Image.png');

    // Input Current Address
    cy.get('#currentAddress').type('Jl Sukahati, Tangerang');

    // Choose State
    cy.get('#state').click();
    cy.get('#react-select-3-input').type('NCR{enter}');

    // Choose City
    cy.get('#city').click();
    cy.get('#react-select-4-input').type('Delhi{enter}');

    // Submit Student Registration Form
    cy.get('#submit').scrollIntoView().click({ force: true })


    // Assertions - Modal appears
    cy.get('.modal-content').should('be.visible')
    cy.get('#example-modal-sizes-title-lg')
      .should('contain.text', 'Thanks for submitting the form')

    // Validate submitted data
    cy.get('td').contains('Student Name').next()
      .should('contain.text', 'Riani Putriana')

    cy.get('td').contains('Student Email').next()
      .should('contain.text', 'rianip@gmail.com')

    cy.get('td').contains('Gender').next()
      .should('contain.text', 'Female')

    cy.get('td').contains('Mobile').next()
      .should('contain.text', '0812345678')

    cy.get('td').contains('Date of Birth').next()
      .should('contain.text', '16 April,2000')

    cy.get('td').contains('Subjects').next()
      .should('contain.text', 'Chemistry, Maths')

    cy.get('td').contains('Hobbies').next()
      .should('contain.text', 'Sports, Reading')

    cy.get('td').contains('Picture').next()
      .should('contain.text', 'Image.png')
  
    cy.get('td').contains('Address').next()
      .should('contain.text', 'Jl Sukahati, Tangerang')
    
    cy.get('td').contains('State and City').next()
      .should('contain.text', 'NCR Delhi')
  })

it('TC-06: Address with special characters', () => { 
    // Input First Name
    cy.get('#firstName').type('Riani');

    // Input Last Name
    cy.get('#lastName').type('Putriana');

    // Input Email
    cy.get('#userEmail').type('rianip@gmail.com');

    // Choose Gender
    cy.get('label[for="gender-radio-2"]').click();

    // Input User Number
    cy.get('#userNumber').type('0812345678');

    // Input Subjects
    cy.get('#subjectsInput').type('Chemistry{enter}');

    // Input Date of Birth
    cy.get('#dateOfBirthInput').click();
    cy.get('.react-datepicker__month-select').select('April');
    cy.get('.react-datepicker__year-select').select('2000');
    cy.get('.react-datepicker__day--016').click();

    // Hobbies (Checkbox)
    cy.get('label[for="hobbies-checkbox-1"]').click() 

    // Upload Picture
    cy.get('#uploadPicture').selectFile('cypress/fixtures/Image.png');

    // Input Current Address
    cy.get('#currentAddress').type('Jl Sukahati @21 *#%, Tangerang');

    // Choose State
    cy.get('#state').click();
    cy.get('#react-select-3-input').type('NCR{enter}');

    // Choose City
    cy.get('#city').click();
    cy.get('#react-select-4-input').type('Delhi{enter}');

    // Submit Student Registration Form
    cy.get('#submit').scrollIntoView().click({ force: true })


    // Assertions - Modal appears
    cy.get('.modal-content').should('be.visible')
    cy.get('#example-modal-sizes-title-lg')
      .should('contain.text', 'Thanks for submitting the form')

    // Validate submitted data
    cy.get('td').contains('Student Name').next()
      .should('contain.text', 'Riani Putriana')

    cy.get('td').contains('Student Email').next()
      .should('contain.text', 'rianip@gmail.com')

    cy.get('td').contains('Gender').next()
      .should('contain.text', 'Female')

    cy.get('td').contains('Mobile').next()
      .should('contain.text', '0812345678')

    cy.get('td').contains('Date of Birth').next()
      .should('contain.text', '16 April,2000')

    cy.get('td').contains('Subjects').next()
      .should('contain.text', 'Chemistry')

    cy.get('td').contains('Hobbies').next()
      .should('contain.text', 'Sports')

    cy.get('td').contains('Picture').next()
      .should('contain.text', 'Image.png')
  
    cy.get('td').contains('Address').next()
      .should('contain.text', 'Jl Sukahati @21 *#%, Tangerang')
    
    cy.get('td').contains('State and City').next()
      .should('contain.text', 'NCR Delhi')
  })  
  
})