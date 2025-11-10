describe('SauceDemo E-commerce Tests', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  // Test Case 1: Login válido (Positivo)
  it('TC001 - Deve fazer login com credenciais válidas', () => {
    cy.fixture('test-data').then((data) => {
      cy.get('[data-test="username"]').type(data.validUser.username);
      cy.get('[data-test="password"]').type(data.validUser.password);
      cy.get('[data-test="login-button"]').click();
      
      cy.url().should('include', '/inventory.html');
      cy.get('.title').should('contain', 'Products');
      cy.get('.shopping_cart_link').should('be.visible');
    });
  });

  // Test Case 2: Login inválido (Negativo)
  it('TC002 - Não deve fazer login com credenciais inválidas', () => {
    cy.fixture('test-data').then((data) => {
      cy.get('[data-test="username"]').type(data.invalidUser.username);
      cy.get('[data-test="password"]').type(data.invalidUser.password);
      cy.get('[data-test="login-button"]').click();
      
      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', 'Username and password do not match');
    });
  });

  // Test Case 3: Adicionar produto ao carrinho
  it('TC003 - Deve adicionar um produto ao carrinho', () => {
    cy.fixture('test-data').then((data) => {
      // Login
      cy.get('[data-test="username"]').type(data.validUser.username);
      cy.get('[data-test="password"]').type(data.validUser.password);
      cy.get('[data-test="login-button"]').click();

      // Adicionar produto ao carrinho
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      cy.get('.shopping_cart_badge').should('contain', '1');
      
      // Verificar carrinho
      cy.get('.shopping_cart_link').click();
      cy.url().should('include', '/cart.html');
      cy.get('.cart_item').should('have.length', 1);
      cy.get('.inventory_item_name').should('contain', 'Sauce Labs Backpack');
    });
  });

  // Test Case 4: Finalizar compra com sucesso
  it('TC004 - Deve finalizar uma compra com sucesso', () => {
    cy.fixture('test-data').then((data) => {
      // Login
      cy.get('[data-test="username"]').type(data.validUser.username);
      cy.get('[data-test="password"]').type(data.validUser.password);
      cy.get('[data-test="login-button"]').click();

      // Adicionar produto e ir para carrinho
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      cy.get('.shopping_cart_link').click();

      // Checkout
      cy.get('[data-test="checkout"]').click();
      
      // Preencher informações
      cy.get('[data-test="firstName"]').type(data.checkoutInfo.firstName);
      cy.get('[data-test="lastName"]').type(data.checkoutInfo.lastName);
      cy.get('[data-test="postalCode"]').type(data.checkoutInfo.postalCode);
      cy.get('[data-test="continue"]').click();

      // Finalizar compra
      cy.get('[data-test="finish"]').click();
      
      // Verificar confirmação
      cy.get('.complete-header').should('contain', 'Thank you for your order!');
      cy.url().should('include', '/checkout-complete.html');
    });
  });

  // Test Case 5: Filtrar produtos
  it('TC005 - Deve filtrar produtos por preço (low to high)', () => {
    cy.fixture('test-data').then((data) => {
      // Login
      cy.get('[data-test="username"]').type(data.validUser.username);
      cy.get('[data-test="password"]').type(data.validUser.password);
      cy.get('[data-test="login-button"]').click();

      // Aplicar filtro
      cy.get('[data-test="product_sort_container"]').select('lohi');
      
      // Verificar ordenação
      cy.get('.inventory_item_price').then(($prices) => {
        const prices = $prices.map((_, el) => 
          parseFloat(el.innerText.replace('$', ''))
        ).get();
        
        const sortedPrices = [...prices].sort((a, b) => a - b);
        expect(prices).to.deep.equal(sortedPrices);
      });
    });
  });

  // Test Case 6: Logout do sistema
  it('TC006 - Deve fazer logout com sucesso', () => {
    cy.fixture('test-data').then((data) => {
      // Login
      cy.get('[data-test="username"]').type(data.validUser.username);
      cy.get('[data-test="password"]').type(data.validUser.password);
      cy.get('[data-test="login-button"]').click();

      // Logout
      cy.get('#react-burger-menu-btn').click();
      cy.get('#logout_sidebar_link').click();
      
      // Verificar redirecionamento para login
      cy.url().should('eq', 'https://www.saucedemo.com/');
      cy.get('[data-test="username"]').should('be.visible');
      cy.get('[data-test="password"]').should('be.visible');
    });
  });
});