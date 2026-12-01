
const parentCategories = [
  {
    id: 'cfa-level1',
    name: 'CFA Level 1',
    description: 'Chartered Financial Analyst Level 1',
    createdAt: new Date().toISOString()
  }
];

// Subcategories
const subcategories = [
  { id: 'cfa-l1-ethics', name: 'Ethical and Professional Standards', parentId: 'cfa-level1' },
  { id: 'cfa-l1-quantitative-methods', name: 'Quantitative Methods', parentId: 'cfa-level1' },
  { id: 'cfa-l1-economics', name: 'Economics', parentId: 'cfa-level1' },
  { id: 'cfa-l1-financial-statement', name: 'Financial Statement Analysis', parentId: 'cfa-level1' },
  { id: 'cfa-l1-corporate-issuers', name: 'Corporate Issuers', parentId: 'cfa-level1' },
  { id: 'cfa-l1-equity-investments', name: 'Equity Investments', parentId: 'cfa-level1' },
  { id: 'cfa-l1-fixed-income', name: 'Fixed Income', parentId: 'cfa-level1' },
  { id: 'cfa-l1-derivatives', name: 'Derivatives', parentId: 'cfa-level1' },
  { id: 'cfa-l1-alternative-investments', name: 'Alternative Investments', parentId: 'cfa-level1' },
  { id: 'cfa-l1-portfolio-management', name: 'Portfolio Management', parentId: 'cfa-level1' }
];

// Flashcards - each includes category, subcategory, and type
const flashcardData = [
  {
    id: 1,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements is most accurate? Ethics can be described as:",
    options: ['A set of moral principles that provide guidance for our behavior', 'A commitment to upholding the law.', 'An individual’s personal opinion about right and wrong.'],
    correctAnswer: 'A set of moral principles that provide guidance for our behavior', // Index of correct option
    back: " Ethics can be described as a set of moral principles that provide guidance for our behavior; these may be moral principles shared by a community or societal group.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
  {
    id: 2,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements is most accurate? Investment professionals have a special responsibility to act ethically because:",
    options: ['The industry is heavily regulated.', 'They are entrusted to protect clients’ assets.', 'The profession requires compliance with its code of ethics.'],
    correctAnswer: 'They are entrusted to protect clients’ assets.', // Index of correct option
    back: " Investment professionals have a special responsibility because clients entrust them to protect the clients’ assets.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
  
  {
    id: 3,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Stewart has been hired by Goodner Industries, Inc., to manage its pension fund. Stewart’s duty of loyalty, prudence, and care is owed to:",
    options: ['The management of Goodner.', 'The participants and beneficiaries of Goodner’s pension plan.', 'The shareholders of Goodner.'],
    correctAnswer: 'The participants and beneficiaries of Goodner’s pension plan.', // Index of correct option
    back: "Under Standard III(A) Loyalty, Prudence, and Care, members and candidates who manage a company’s pension fund owe these duties to the participants and beneficiaries of the pension plan, not the management of the company or the company’s shareholders.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 4,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-quantitative-methods',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "An investor purchased 100 shares of a stock for USD 34.50 per share at the beginning of the quarter. If the investor sold all of the shares for USD 30.50 per share after receiving a USD 51.55 dividend payment at the end of the quarter, the investor’s holding period return is closest to:",
    options: ['−13.0 percent.', '−11.6 percent.', '−10.1 percent.'],
    correctAnswer: ' ', // Index of correct option
    back: "Applying Equation 2, the holding period return is −10.1%, calculated as follows: R = (3,050 − 3,450 + 51.55)/3,450 = −10.1%. The holding period return comprised of a dividend yield of 1.49% (=51.55/3,450) and a capital loss of −11.59% (= −400/3,450).",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 5,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-quantitative-methods',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Grupo Ignacia issued 10-year corporate bonds four years ago. The bonds pay an annualized coupon of 10.7 percent on a semiannual basis, and the current price of the bonds is MXN 97.50 per MXN 100 of par value. The YTM of the bonds is closest to:",
    options: ['11.28 percent.', '11.50 percent.', '11.71 percent.'],
    correctAnswer: '11.28 percent.', // Index of correct option
    back: "The YTM is calculated by solving for the RATE spreadsheet function with the following inputs: number of periods of 12 (=6×2), coupon payments of 5.35 (=10.7/2), PV of −97.50, and FV of 100. The resulting solution for RATE of 5.64 percent is in semiannual terms, so multiply by 2 to calculate annualized YTM of 11.28 percent. B is incorrect, as 11.50 percent is the result if the number of periods used is eight, instead of 12. C is incorrect, as 11.71 percent is the result if the number of periods used is 6, instead of 12.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 6,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-quantitative-methods',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements is true in the use of Machine Learning (ML):",
    options: ['Some techniques are termed “black box” due to data biases.', 'Human judgment is not needed because algorithms continuously learn from data.', 'Training data can be learned too precisely, resulting in inaccurate predictions when used with different datasets.'],
    correctAnswer: ' ', // Index of correct option
    back: "Overfitting occurs when the ML model learns the input and target dataset too precisely. In this case, the model has been “overtrained” on the data and is treating noise in the data as true parameters. An ML model that has been overfitted is not able to accurately predict outcomes using a different dataset and might be too complex.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 7,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-economics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A company has total variable costs of $4 million and fixed costs of $3 million. Based on this information, the company will stay in the market in the long term if total revenue is at least:",
    options: ['$3.0 million.', '$4.5 million.', '$7.0 million.'],
    correctAnswer: ' ', // Index of correct option
    back: "A company will stay in the market in the long term if total revenue is equal to, or greater than, total cost. Because total costs are $7 million ($4 million variable costs and $3 million fixed costs), the company will stay in the market in the long term if total revenue equals at least $7 million.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 8,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-economics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements regarding a country’s political cooperation is most accurate?",
    options: ['If a country is engaged in military conflict, there is a higher cost to cooperation.', 'A country with few internal resources is not likely to rely on political cooperation.', 'Interest prioritization does not determine the depth and nature of political cooperation.'],
    correctAnswer: ' ', // Index of correct option
    back: "If a country is engaged in military conflict, there is a higher cost to cooperation. B is incorrect because a country with few internal resources is likely to rely on political cooperation. C is incorrect because interest prioritization does determine the depth and nature of political cooperation.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 9,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-economics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "An executive from Switzerland checks into a hotel room in Spain and is told by the manager that EUR 1 will buy CHF 1.2983. From the executive’s perspective, an indirect exchange rate quote would be:",
    options: ['EUR 0.7702 per CHF1.', 'CHF 0.7702 per EUR1.', 'EUR 1.2983 per CHF1.'],
    correctAnswer: ' ', // Index of correct option
    back: "An indirect quote takes the foreign country as the price currency and the domestic country as the base currency. To get Swiss francs— which is the executive’s domestic currency—as the base currency, the quote must be stated as EUR/ CHF. Using the manager’s information, the indirect exchange rate is (1/1.2983) = 0.7702.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 10,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-corporate-issuers',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following organizational forms provides for the least owner liability of business debts?",
    options: [' General partnership.', 'Private limited company.', 'Sole proprietorship.'],
    correctAnswer: ' ', // Index of correct option
    back: "In both the sole proprietorship and general partnership forms of organization, the owners are personally liable for all debts assumed by the company. In a private limited company, owner (shareholder) liability is limited to the value of their ownership stake.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 11,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-corporate-issuers',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Keown Corporation is experiencing liquidity challenges. As an analyst, you note three recent trends related to Keown’s working capital:",
    options: ['An increase in average days sales outstanding is a drag on liquidity.', 'An increase in days of inventory on hand is a drag on liquidity.', 'An increase in credit limits by lenders is a pull on liquidity.'],
    correctAnswer: ' ', // Index of correct option
    back: "The increase in credit limits is not a pull on liquidity but is in fact the opposite: it provides liquidity. A is incorrect, because an increase in days sales outstanding is a drag on liquidity as it results in slower or delayed cash inflows. B is incorrect, because higher days of inventory on hand is a drag on liquidity as it extends the cash conversion cycle. ",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 12,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-corporate-issuers',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Companies selling in markets with many competitors and little or no product differentiation are often ____________; in contrast, companies selling differentiated products with few competitors tend to have ____________.",
    options: ['Crowdsourcing; bundling.', 'Price takers; pricing power.', 'Omnichannel; direct sales.'],
    correctAnswer: ' ', // Index of correct option
    back: "Markets with many competitors and homogeneous products are characterized by having perfect or near-perfect competition market structures, with prices determined by market supply and demand.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 13,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-financial-statement',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "For its fiscal year-end, Sublyme Corporation reported net income of USD 200 million and a weighted average of 50,000,000 common shares outstanding. There are 2,000,000 convertible preferred shares outstanding that paid an annual dividend of USD 5. Each preferred share is convertible into two shares of the common stock. The diluted EPS is closest to:",
    options: ['USD 3.52.', 'USD 3.65.', 'USD 3.70.'],
    correctAnswer: ' ', // Index of correct option
    back: "Diluted EPS = (Net income)/(Weighted average number of shares outstanding + New common shares that would have been issued at conversion)= USD 200,000,000/[50,000,000 + (2,000,000×2)] = USD 3.70. The diluted EPS assumes that the preferred dividend is not paid and that the shares are converted at the beginning of the period.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 14,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-financial-statement',
    type: 'multiple-choice', // flashcard or multiple-choice 
    front: "*Eric’s Used Book Store prepares its financial statements in accordance with IFRS. later marked down to GBP 550,000. One of the books, however, was later discovered to be a rare collectible item, and the inventory is now worth an estimated GBP 3 million. The inventory is most likely reported on the balance sheet at: ",
    options: ['GBP 550,000', 'GBP 1,000,000', 'GBP 3,000,000'],
    correctAnswer: 'GBP 1,000,000', // Index of correct option
    back: "Under IFRS, the reversal of write- downs is required if net realizable value increases. The inventory will be reported on the balance sheet at GBP 1,000,000. The inventory is reported at the lower of cost or net realizable value.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 15,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-financial-statement',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "*In the current year, Michaels Company has a carrying amount of USD 3,500,000 and tax base of USD 5,000,000 for accounts receivable. Michaels will most likely recognize:",
    options: ['A deferred tax asset', 'A deferred tax liability', 'No deferred tax asset or liability'],
    correctAnswer: 'No deferred tax asset or liability', // Index of correct option
    back: "Because the carrying amount is less than the tax base for this asset, this difference is a temporary difference that will result in a deferred tax asset. B is incorrect because a deferred tax liability would apply if the carrying amount was greater than the asset base. C is incorrect because this is not a permanent difference thus there will be either a deferred tax asset or deferred tax liability.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 16, 
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-equity-investments',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "*Which of the following statements about exchange-traded funds is most correct?",
    options: ['Exchange-traded funds are not backed by any assets.', 'The investment companies that create exchange- traded funds are financial intermediaries.', 'The transaction costs of trading shares of exchange-traded funds are substantially greater than the combined costs of trading the underlying assets of the fund.'],
    correctAnswer: ' ', // Index of correct option
    back: "The investment companies that create exchange-traded funds (ETFs) are financial intermediaries. ETFs are securities that represent ownership in the assets held by the fund. The transaction costs of trading shares of ETFs are substantially lower than the combined costs of trading the underlying assets of the ETF.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 17,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-equity-investments',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Security market indexes are:",
    options: ['Constructed and managed like a portfolio of securities.', 'Simple interchangeable tools for measuring the returns of different asset classes.', ' Valued on a regular basis using the actual market prices of the constituent securities.'],
    correctAnswer: ' ', // Index of correct option
    back: "Security market indexes are constructed and managed like a portfolio of securities.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 18  ,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-equity-investments',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "*With respect to the efficient market hypothesis, if security prices reflect only past prices and trading volume information, then the market is:",
    options: ['Weak-form efficient.', 'Strong-form efficient', 'Semi-strong-form efficient'],
    correctAnswer: ' ', // Index of correct option
    back: "The weak-form efficient market hypothesis is defined as a market where security prices fully reflect all market data, which refers to all past price and trading volume information.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 19,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-fixed-income',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Exceptions to the maturity effect exist for bonds that have:",
    options: ['Long maturities, make small coupon payments, and trade at a discount.', 'Short maturities, have high coupon rates, and trade at a discount.', ' Long maturities, have high coupon rates, and trade at a premium.'],
    correctAnswer: ' ', // Index of correct option
    back: "Exceptions to the maturity effect are rare and occur only for low-coupon (but not zero- coupon) long-term bonds trading at a discount. B is incorrect because the maturity effect holds for bonds that have short maturities and high coupons. C is incorrect because the maturity effect always holds on bonds priced at a premium above par value.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 20,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-fixed-income',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Assume that today (t = 0) the current US five-year Treasury note trades at a price equal to the bond’s face value of USD 50,000,000. The security buyer takes delivery of the US Treasury note today and pays the security seller USD 50,000,000. Assume a repo term of 45 days (and 360 days in a year) and a repo rate of 0.375%. If the buyer agrees to return the five-year Treasury note 45 days from today (t = T) to the seller, the repurchase price is closest to:",
    options: ['USD 50,015,625', 'USD 50,023,438', 'USD 50,187,500'],
    correctAnswer: 'USD 50,023,438', // Index of correct option
    back: "USD 50,023,438 is calculated as: USD 50,000,000 × [1 + (0.375% × 45/360)] = USD 50,023,438. In effect, the security seller borrows USD 50,000,000 on a short-term basis at a low cost, with interest (USD 23,438) paid at maturity, because the loan is collateralized by the US Treasury note. A is incorrect because a repo term of 30 days, as opposed to 45 days, is incorrectly used: USD 50,000,000 × [1 + (0.375% × 30/360)] = USD 50,015,625. C is incorrect because the repo term and number of days in a year are not used: USD 50,000,000 × (1 + 0.375%) = USD 50,187,500.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 21,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-fixed-income',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements regarding securitized products is correct?",
    options: ['Credit tranching offers credit protection for the equity tranche in a securitization.', 'Pass-through securities are the simplest securitized structure and involve issuers retaining the underlying assets.', 'In a true securitization, the underlying pool of assets is removed from the balance sheet and transferred into an independent legal entity that issues securities backed by these assets.'],
    correctAnswer: ' ', // Index of correct option
    back: " In a true securitization, the specific pool of assets is removed from the balance sheet and transferred into a separate and independent legal entity that then issues securities backed by these pooled assets. A is incorrect because credit tranching offers credit protection for the more senior bond classes in a securitization not the equity tranche. B is incorrect because covered bonds, not pass- through securities, are the simplest securitization structure, which involves the issuer retaining the underlying assets on its balance sheet.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 23,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-derivatives',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Which of the following responses is closest to the one-year futures price of a stock with a spot price (S0) of €125 and an annual dividend of €2.50 paid at maturity if the risk-free rate is 1%?",
    options: ['€123.75', '€122.50', '€126.25'],
    correctAnswer: '€123.75', // Index of correct option
    back: "The no arbitrage futures price for an underlying asset with known benefits, such as a dividend, may be determined using the following equation: f0(T) = [S0 − PV0(I)] (1 + r)T. First, solve for the present value of the dividend PV0(I) as follows: €2.48 = (€2.50/1.01). Substitute PV0(I) into the original equation to solve for f0(T): f0(T) = €123.75 = (€125 − €2.48)(1.01). ",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 24,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-derivatives',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Which of the following statements best describes a shareholder’s claim in terms of an option payoff?",
    options: ['Shareholder payoff resembles the payoff of a put option on firm value.', 'Shareholder payoff resembles the payoff of a covered call option on firm value.', 'Shareholder payoff resembles the payoff of a call option on firm value.'],
    correctAnswer: 'Shareholder payoff resembles the payoff of a covered call option on firm value.', // Index of correct option
    back: "When considering shareholder claims in option terms, the shareholder payoff resembles a call option on firm value.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 25,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-alternative-investments',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "*Which of the following statements most correctly describes why commodity investments are thought to provide a hedge against inflation?",
    options: ['The returns on commodity investing are driven by commodity price changes, and inflation partially reflects these changes.', 'Commodity prices increase after inflation rates increase.', 'Expectations of higher inflation cause commodity prices to increase.'],
    correctAnswer: 'The returns on commodity investing are driven by commodity price changes, and inflation partially reflects these changes.', // Index of correct option
    back: "Commodity prices are a significant portion of consumer prices because commodities include aspects of everyday life, such as food and energy, and thus consumer price inflation will incorporate the effects of commodity price changes. By investing in commodities, an investor is, at least partially, hedged against the inflation that occurs with rising commodity prices. B is incorrect because inflation and commodity prices do not move together, but instead, changes in the inflation rate lag behind changes in commodity prices. C is incorrect because in this case, commodity price increases occur before inflation changes.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 26,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-alternative-investments',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Which of the following parties is responsible for the portfolio management of a fund of hedge funds?",
    options: ['Accredited investor.', 'General partner.', 'Limited partner.'],
    correctAnswer: 'General partner.', // Index of correct option
    back: "The general partner is responsible for choosing the hedge funds in a fund of hedge funds. A and C are incorrect because they refer to customers or investors in the fund.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 27,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-alternative-investments',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A cryptocurrency miner can earn new digital assets by:",
    options: ['Solving complex algorithm puzzles to validate blocks of transactions onto a blockchain network based on a PoS protocol.', 'Staking his own cryptocurrencies to validate blocks of transactions onto a blockchain network based on a PoW protocol.', 'Validating and locking transactions onto a blockchain irrespective of the consensus protocol adopted by the particular network.'],
    correctAnswer: ' ', // Index of correct option
    back: "Under both PoW and PoS consensus protocols, the validation of the transactions, or “mining,” always comes with rewards. A successful miner that validates the transactions obtains new digital assets—either a cryptocurrency or a token. For blockchain networks based on the PoW protocol, the miner earns his digital assets by solving complex algorithm puzzles to validate blocks of transactions onto a blockchain network. For blockchain networks based on the PoS protocol, the miner earns his digital assets by staking his own to validate and attest to the new blocks of transactions.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 28,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-portfolio-management',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "*With respect to the portfolio management process, the asset allocation is determined in the:",
    options: ['Planning step.', 'Feedback step.', 'Execution step.'],
    correctAnswer: ' ', // Index of correct option
    back: "The client’s objectives and constraints are established in the investment policy statement and are used to determine the client’s target asset allocation, which occurs in the execution step of the portfolio management process.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 29,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-portfolio-management',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A client who is a director of a publicly listed corporation is required by law to refrain from trading that company’s stock at certain points of the year when disclosure of financial results are pending. In preparing a written investment policy statement (IPS) for this client, this restriction on trading:",
    options: ['Is irrelevant to the IPS.', 'Should be included in the IPS.', 'Makes it illegal for the portfolio manager to work with this client.'],
    correctAnswer: ' ', // Index of correct option
    back: "When a client has a restriction in trading, such as this obligation to refrain from trading, the IPS “should note this constraint so that the portfolio manager does not inadvertently trade the stock on the client’s behalf.”",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 30,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-portfolio-management',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "*Which of the following is the correct sequence of events for risk governance and management that focuses on the entire enterprise? Establishing:",
    options: ['Risk tolerance, then risk budgeting, and then risk exposures.', 'Risk exposures, then risk tolerance, and then risk budgeting.', 'Risk budgeting, then risk exposures, and then risk tolerance.'],
    correctAnswer: 'Risk tolerance, then risk budgeting, and then risk exposures.', // Index of correct option
    back: "In establishing a risk management system, determining risk tolerance must happen before specific risks can be accepted or reduced. Risk tolerance defines the appetite for risk. Risk budgeting determine how or where the risk is taken and quantifies the tolerable risk by specific metrics. Risk exposures can then be measured and compared against the acceptable risk.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },
 
  {
    id: 31,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Which of the following statements is most accurate? Standards of conduct:",
    options: ['are a necessary component of any code of ethics.', 'serve as a general guide regarding proper conduct by members of a group.', 'serve as benchmarks for the minimally acceptable behavior required of members of a group.'],
    correctAnswer: 'serve as benchmarks for the minimally acceptable behavior required of members of a group.', // Index of correct option
    back: "serve as benchmarks for the minimally acceptable behavior required of members of a group.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 32,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements best completes the following sentence? Professionals use their specialized knowledge and skills:",
    options: ['in service to others.', 'to advance their careers.', 'for the exclusive benefit of their employers.'],
    correctAnswer: 'in service to others.', // Index of correct option
    back: "in service to others.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },


   {
    id: 33,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Which of the following statements is most accurate? A profession’s code of ethics:",
    options: ['publicly communicates the shared principles and expected behaviors of a profession’s members.', 'includes standards of conduct or specific benchmarks for behavior.', 'ensures that all members of a profession will act ethically at all times.'],
    correctAnswer: 'publicly communicates the shared principles and expected behaviors of a profession’s members.', // Index of correct option
    back: "",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 34,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following will most likely determine whether an individual will behave unethically?",
    options: ['The person’s internal traits and intrinsic motivation', 'External factors, such as environmental or cultural elements', 'The person’s character'],
    correctAnswer: 'External factors, such as environmental or cultural elements', // Index of correct option
    back: "External factors, such as environmental or cultural elements",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 35,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements is most accurate?",
    options: ['Large financial rewards, such as bonuses, are the most powerful situational influences.', 'When decision-making focuses on short-term factors, the likelihood of ethical conduct increases.', 'Situational influences can motivate individuals to act in their short-term self-interests without recognizing the long-term risks or consequences for themselves and others.'],
    correctAnswer: 'Situational influences can motivate individuals to act in their short-term self-interests without recognizing the long-term risks or consequences for themselves and others.', // Index of correct option
    back: "Situational influences can motivate individuals to act in their short-term self-interests without recognizing the long-term risks or consequences for themselves and others.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 36,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements is most accurate?",
    options: ['All legal behavior is ethical behavior.', 'Some ethical behavior may be illegal.', 'Legal standards represent the highest standard.'],
    correctAnswer: 'Some ethical behavior may be illegal.', // Index of correct option
    back: "Some ethical behavior may be illegal.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 37,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements is most accurate?",
    options: ['New laws designed to reduce or eliminate conduct that adversely affects the markets can create opportunities for different, but similarly problematic, conduct.', 'Increased regulations are the most useful means to reduce unethical behavior by market participants.', 'Regulators quickly design and implement laws and regulations to address practices that adversely affect the fairness and efficiency of markets.'],
    correctAnswer: 'New laws designed to reduce or eliminate conduct that adversely affects the markets can create opportunities for different, but similarly problematic, conduct.', // Index of correct option
    back: "New laws designed to reduce or eliminate conduct that adversely affects the markets can create opportunities for different, but similarly problematic, conduct.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 38,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Which of the following statements is most accurate? An ethical decision-making framework:",
    options: ['is used to improve compliance with laws and regulations.', 'is a tool for analyzing the potential alternative actions and consequences of a decision.', 'is only beneficial when a firm lacks a code of ethics.'],
    correctAnswer: 'is a tool for analyzing the potential alternative actions and consequences of a decision.', // Index of correct option
    back: "An ethical decision-making framework is a tool for analyzing the potential alternative actions and consequences of a decision.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 39,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following is most accurate? Ethical decision-making frameworks:",
    options: ['focus attention on short-term consequences.', 'raise awareness of different perspectives.', 'allocate more weight to those who will directly benefit from the decision.'],
    correctAnswer: 'raise awareness of different perspectives.', // Index of correct option
    back: "A is correct. Ethical decision-making frameworks raise awareness of different perspectives. The framework should consider short-term consequences, but they are not the focus of the framework. Similarly, the framework may allocate more weight to those who directly benefit from decisions, but this is not the primary goal of an ethical decision-making framework.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 40,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following is most accurate? Ethical decision-making frameworks:",
    options: ['are not needed if behavior is legal.', 'identify who gains the most from a decision.', 'can help reduce unanticipated ethical lapses and unexpected consequences.'],
    correctAnswer: 'can help reduce unanticipated ethical lapses and unexpected consequences.', // Index of correct option
    back: "C is correct. Ethical decision-making frameworks can help avoid unanticipated ethical consequences. As it relates to A, ethics standards are often higher than legal standards so an ethical decision-making framework would be needed. Although B is accurate, identifying who gains most from the decision is a small component of the framework.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 41,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Using an ethical decision-making framework, which of the following duties would most likely take precedence in the scenario described? The financial adviser’s duty to his:",
    options: ['colleagues.', 'client.', 'employer.'],
    correctAnswer: 'client.', // Index of correct option
    back: "Using an ethical decision-making framework, the financial adviser’s relationship with his client would most likely take precedence in this scenario. The adviser should put his client’s interests first. The exception to client interests taking precedence occurs when market integrity effects take precedence.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 42,
    categoryId: 'cfa-level1',
    subcategoryId: 'cfa-l1-ethics',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Using an ethical decision-making framework, the financial adviser would most likely:",
    options: ['recommend that the elderly client invest at least some of his assets in the highly rated fund.', 'disclose the commission he would earn before recommending that the elderly client invest at least some of his assets in the highly rated fund.', 'research other investments that can provide steady income before making a recommendation to his elderly client.'],
    correctAnswer: 'research other investments that can provide steady income before making a recommendation to his elderly client.', // Index of correct option
    back: "Using an ethical decision-making framework, the financial adviser would identify the relevant facts, stakeholders, duties owed, and potential conflicts. In this scenario, the financial adviser owes a duty to his client as well as his employer. His client’s interests take precedence over all other interests. The bonus and his colleague’s desire to help his mother are situational influences. To navigate this situation, the financial adviser should seek additional information; he should research the risk and return parameters and fee structures of other investments that can provide steady income before making a recommendation to his client.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 43,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Fill in the two blanks below using the two of the following four possible terms below to complete: A _____________________ likely has the greatest access to financing, while a _____________________ likely has the least access to financing.",
    options: ['sole proprietorship', 'public limited company (corporation)', 'limited partnership', 'general partnership'],
    correctAnswer: 'A public limited company (corporation) likely has the greatest access to financing, while a sole proprietorship likely has the least access to financing.', // Index of correct option
    back: "A primary difference across organizational forms is access to financing to fund investments. The sole proprietorship is limited to its individual owner’s ability to invest her own money and borrowing capacity as an individual. At the other end of the spectrum, a public limited company can access a broad array of outside investors by issuing debt and/or equity securities.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 44,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following organizational forms provides for the least owner liability of business debts?",
    options: ['Sole proprietorship', 'General partnership', 'Private limited company'],
    correctAnswer: 'Private limited company', // Index of correct option
    back: " In both the sole proprietorship and general partnership forms of organization, the owners are personally liable for all debts assumed by the company. In a private limited company, owner (shareholder) liability is limited to the value of their ownership stake.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 45,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Voting rights of a corporate issuer’s shareholders generally refer to which of the following?",
    options: ['The ability to elect members of the company’s board of directors', 'The ability of the corporation to vote in political elections', 'The direct ability to elect a chief executive officer of the company'],
    correctAnswer: 'The ability to elect members of the company’s board of directors', // Index of correct option
    back: "The voting rights of shareholders generally allow them to elect board members as well as vote on other matters outlined in the company’s charter. The board of directors has the responsibility to hire (or retain) the company’s chief executive officer (CEO); thus, voting rights do not give shareholders the direct ability to hire the CEO. Despite the status of a corporation as a distinct legal entity, this status does not provide voting rights in political elections.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 46,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Explain how the following situation reflects double taxation on the corporate organizational form: The corporation pays a 21% tax rate on pre-tax income of USD100 million. The corporation distributes USD10 million to its shareholders. Individuals pay a 20% tax on dividend income.",
    options: ['', '', ''],
    correctAnswer: '', // Index of correct option
    back: "The corporation pays USD21 million in income taxes at the corporate level and, collectively, the shareholders pay USD2 million in individual income taxes on dividends received. In total, USD23 million in income taxes were paid on the pre-tax income of USD100 million. Effectively, the USD10 million paid as dividends was taxed twice, first as business income and again as personal income.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 47,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "True or false: The term “public” for a public corporate issuer means that the company is wholly or partially owned by a government.",
    options: ['True', 'False', 'It depends on the jurisdiction'],
    correctAnswer: 'False', // Index of correct option
    back: "The statement is false because while a public corporate issuer could be owned partly by a government, this condition is not necessary. The term “public” refers only to the fact that a company’s equity securities are traded on an exchange and thus are available for investment by the public.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 48,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "A public company’s shares can be exchanged on a ________________, while a private company’s shares suffer from a lack of price ____________________.",
    options: ['', '', ''],
    correctAnswer: 'A public company’s shares can be exchanged on a stock exchange, while a private company’s shares suffer from a lack of price transparency.', // Index of correct option
    back: "A public company’s shares can be exchanged on a stock exchange, while a private company’s shares suffer from a lack of price transparency.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 49,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Identify two features that distinguish a general partnership from a limited partnership.",
    options: ['', '', ''],
    correctAnswer: 'Owner–manager relationship: The management of a general partnership is typically shared by the general partners, while in a limited partnership, the general partner often exercises most managerial responsibilities. Owner liability of business debts and obligations: In a general partnership, the partners are personally legally liable for business debt and actions undertaken by the company. In a limited partnership, only the general partner faces personal liability; limited partners’ liability is limited to their investment in the partnership.', // Index of correct option
    back: "Owner–manager relationship: The management of a general partnership is typically shared by the general partners, while in a limited partnership, the general partner often exercises most managerial responsibilities. Owner liability of business debts and obligations: In a general partnership, the partners are personally legally liable for business debt and actions undertaken by the company. In a limited partnership, only the general partner faces personal liability; limited partners’ liability is limited to their investment in the partnership.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 50,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^If a company owner expects to have a significant need for financing, which of the following organizational forms is the least appropriate choice?",
    options: ['Sole proprietorship', 'General partnership', 'Limited liability company'],
    correctAnswer: 'Sole proprietorship', // Index of correct option
    back: "A sole proprietorship is limited in financing to the owner’s funds and by the amount the owner can borrow personally. A partnership expands access to financing by adding owners, spreading risk, and adding borrowing capacity. The corporate form provides for the broadest access to financing because there are no limits to the number of shareholders and, with limited liability, shareholders are relatively more comfortable with the company borrowing.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 51,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Fill in the blanks in the following sentence: ________________ liability is a benefit to the corporate organizational form, but the form does face a possible disadvantage because of ________________ taxation of distributed business income.",
    options: ['', '', ''],
    correctAnswer: 'Limited liability is a benefit to the corporate organizational form, but the form does face a possible disadvantage because of double taxation of distributed business income.', // Index of correct option
    back: "Limited liability is a benefit to the corporate organizational form, but the form does face a possible disadvantage because of double taxation of distributed business income.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 52,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "True or False: Partnerships are typically taxed at the entity level rather than at the individual partner level.",
    options: ['True', 'False', 'Sometimes'],
    correctAnswer: 'False', // Index of correct option
    back: "Partnerships are typically pass-through entities, meaning that business income earned by the partnership is passed through to the partners according to the terms of partnership agreement, and each partner is taxed at the personal level.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 53,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Explain why the separation of ownership from management allows for corporate issuers to have greater access to capital.",
    options: ['', '', ''],
    correctAnswer: '', // Index of correct option
    back: "By separating ownership from management responsibilities, corporations can attract a broad range of owners, especially individuals and institutions, who do not want to be involved in management but would like to participate as investors. The separation of ownership from management allows corporations to attract a broad range of owners, especially individuals and institutions, who do not want to be involved in management but would like to participate as investors.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 54,
    categoryId: 'cfa-level1',
    subcategoryId: 'flashcard',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Limited liability of shareholders refers to the fact that the ________________ amount shareholders may lose on their investment is the ________________ paid to buy the shares.",
    options: ['', '', ''],
    correctAnswer: 'Limited liability of shareholders refers to the fact that the maximum amount shareholders may lose on their investment is the price paid to buy the shares.', // Index of correct option
    back: "",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 55,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "In which of the following situations does the double taxation of the corporate organizational form matter the least?",
    options: ['The company expects to pay all its after-tax income as a dividend to shareholders each year.', 'The company is expecting to reinvest all its after-tax profits each year into growth of the business.', '"The company’s shareholders reside in a tax jurisdiction with a high tax rate on dividend income."'],
    correctAnswer: 'The company is expecting to reinvest all its after-tax profits each year into growth of the business.', // Index of correct option
    back: "Reinvestment of all profits implies that the company pays no dividend to shareholders, and thus, no double taxation occurs.A is incorrect. Double taxation occurs because dividend income is taxed at both the corporate level and the shareholders’ personal levels. If all after-tax profits are distributed, shareholders are taxed twice on the business’s income.B is incorrect because a high tax rate on shareholders’ dividend income received would be a strong impetus to retain profits, find alternative means of distributing profits, or change the organizational form.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 56,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Corporate issuers are characterized by all of the following except:",
    options: ['The owners of the corporation are not legally distinct from the corporation.', 'Corporate income is taxed at both the corporate and personal levels.', 'Owners do not need to be involved in management of the company.'],
    correctAnswer: 'The owners of the corporation are not legally distinct from the corporation.', // Index of correct option
    back: "A corporation is a legally separate entity from its owners.A is incorrect because corporate income is taxed at both the corporate and personal levels unless the company pays zero dividends.B is incorrect because shareholders are not required to exercise management control over the company. While in some cases, a large shareholder may serve as senior management or be on the board of directors, most shareholders do not take on management responsibilities.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 57,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "primary features distinguishing public and private companies include",
    options: ['', '', ''],
    correctAnswer: '', // Index of correct option
    back: "a. the ability to transfer ownership between investors,b. the process of issuing new shares, and c. registration and disclosure requirements. ",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 58,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Accredited investors are the capital providers qualified by regulators to invest in public companies. Justify your answer.",
    options: ['false', 'True', ''],
    correctAnswer: 'false', // Index of correct option
    back: "The statement is false. Accredited investors are judged by regulators to have the sophistication for understanding and assuming the risks that come with investing in private, not public, companies.  ",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 59,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A corporate issuer has the following attributes: It has no need for new equity financing, its debt needs are well satisfied through its existing credit facility with a bank, and it has a majority owner that exercises management control of the company. Is this corporate issuer more likely public or private?",
    options: ['public', 'private', ''],
    correctAnswer: 'private', // Index of correct option
    back: "The lack of need for new equity capital implies less reason to have exchange-listed stock, as does the ability to operate the business with the current debt capacity available under its existing credit facility. The majority owner exercising management control could possibly imply either public or private status, although combined with the first two attributes, it is doubtful that such a company would be public.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 60,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following does not reflect a primary difference between an initial public offering (IPO) and a direct listing?",
    options: ['Whether or not employees own shares in the private company', 'Whether or not the amount of capital raised', 'Whether or not the timeline for the listing process'],
    correctAnswer: 'Whether or not employees own shares in the private company', // Index of correct option
    back: "A company with employee shareholders can go public with either an IPO or a direct listing; employee shareownership does not differ by the choice of transaction.C is incorrect. An IPO uses an underwriter to manage the process and underwrite the purchase of new shares, while a direct listing does not. B is incorrect. An IPO raises new capital for the listing company by issuing new shares to the public, while a direct listing does not; it lists only existing shares.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 61,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements does not provide an argument for using a derivative instrument?",
    options: ['Derivatives typically have lower transaction costs than transacting directly in the underlying.', 'Large exposures to an underlying can be created with derivatives for a similar cash outlay', 'Issuers may offset the financial market exposure associated with a commercial transaction.'],
    correctAnswer: 'Large exposures to an underlying can be created with derivatives for a similar cash outlay', // Index of correct option
    back: "Derivative contracts create an exposure to the underlying with a small cash outlay, so this is the statement that does not provide an argument for using a derivative instrument. Statements A and B are statements that are valid arguments for using derivatives.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 62,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "True or False: Debtholders, unlike equity holders, have symmetric potential downside losses and upside gains.",
    options: ['True', 'False', 'It depends on the specific terms of the debt agreement.'],
    correctAnswer: 'False', // Index of correct option
    back: "B is correct; the statement is false. Both debtholders and equity holders have asymmetric potential payoffs. For debtholders, potential upside gains are limited to interest and principal repayments, regardless of how high the value of the firm rises. In contrast, if the value of the firm falls below the value of its debt, debtholders can lose up to their initial investment.For equity holders, equity value is determined as the value of the firm less the value of its debt. Potential upside gains to shareholders are limited only by the future value of the firm, while shareholder losses, like those of debtholders, are limited to their initial investment.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id: 63,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Interest payments to debtholders are:",
    options: ['at the discretion of the board.', 'deductible for corporate income tax purposes', 'residual payments.'],
    correctAnswer: 'deductible for corporate income tax purposes', // Index of correct option
    back: "C is correct. Interest payments on debt are tax deductible for the firm. A is incorrect. Debtholders have priority claims on the cash flows of the firm over shareholders. B is incorrect. Interest payments are contractual, not discretionary like shareholder dividends.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 64,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "In investment decisions, the risk premium:",
    options: ['guarantees that expected returns meet actual returns.', 'compensates investors for uncertainty associated with returns', 'ensures that risk-free investments deliver consistent returns over time.'],
    correctAnswer: 'compensates investors for uncertainty associated with returns', // Index of correct option
    back: "The correct answer is B. The risk premium compensates for the risk associated with the variance between expected, ex ante, and actual, ex post, returns. It compensates for the uncertainty between expected and realized returns. The size of the compensation reflects the increased uncertainty about expected returns: The higher the uncertainty, the higher the risk premium. Answer A is incorrect. The risk premium cannot guarantee that expected returns will always meet realized returns. The risk premium compensates for the inherent uncertainty between expectations and outcomes. Answer C is incorrect. The risk premium is not intended to make risk-free investments deliver consistent returns over time. Risk-free investments do not face default or reinvestment risk.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 65,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "An investor purchases 1,000 shares at USD100 per share. After she receives a dividend of USD3 per share one year later, she sells the shares for USD120 per share. Her tax rate is 25% on capital gains and 15% on capital distributions. Her after-tax return for the year is closest to:",
    options: ['17.55%', '15.00%', '20.00%'],
    correctAnswer: '17.55%', // Index of correct option
    back: "r net − tax = r price × (1− tax capital gains) + r distributions × (1 – tax distributions). a. First, the price return is calculated: r price = (p1-p0)/p0 = 120 -100/100 =20% b. Then, the capital distribution return is calculated: r dist = inc / p0 = 3/100 = 3% c. Finally, the respective after-tax returns are calculated: rprice × (1 – taxcapital gains) + rdistributions × (1 – taxdistributions) = 20.0% × (1 – 25%) + 3.0% × (1 – 15%) = 15.0% + 2.55% = 17.55%.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 66,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^A stock experiences a continuously compounded return of 10% for the first half of a year and 40% for the second half. Its continuously compounded return for the full year is closest to:",
    options: ['50.00%', '54.00%', '56.25%'],
    correctAnswer: '50.00%', // Index of correct option
    back: "The correct response is A, 50.00%. Contiuously compounded returns are additive over time. For each period’s return, we directly add them: 10% for the first half and 40% for the second half, 10% + 40% = 50%. Answer B is incorrect. It does not consider the additive property of continuously compounded returns: 1.1 × 1.4 – 1 = 54%. This treats the returns as if they were realized simple returns for the period and ignores that they are continuously compounded. Answer C is incorrect. It first averages the continuously compounded returns, 10% + 40%  / 2 = 25% , before calculating the period returns, 1.252 – 1 = 56.25%.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 67,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^SolarTech Innovations’ shares showed the following total returns: Year 1: −10% Year 2: 15% Year 3: 20% Over the three-year period, SolarTech shares had a geometric annual return closest to:",
    options: ['7.49%', '8.00%', '9.00%'],
    correctAnswer: '7.49%', // Index of correct option
    back: "[ (1 - 0.10) x (1 +. 0.15) x ( 1 + 0.20) ] ^ 1/3   - 1  = 7.49%",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 68,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Annualized returns are calculated by:",
    options: ['adding all periodic returns within a year.', 'dividing the periodic returns by the number of periods in a year.', 'raising the sum of 1 plus the geometric average periodic return to the power of the number of periods in a year, then subtracting 1.'],
    correctAnswer: 'raising the sum of 1 plus the geometric average periodic return to the power of the number of periods in a year, then subtracting 1.', // Index of correct option
    back: "The correct response is C. Annualized returns are determined by raising the sum of 1 plus the periodic return to the power of the number of periods in a year, then subtracting 1, or rannualized = (1 + rperiod)c – 1. This approach incorporates the compounding effect of returns over multiple periods within a year. Answer A is incorrect. The approach fails to account for the compounding effects of returns, which is essential for accurately annualizing returns. Answer B is incorrect. This approach oversimplifies the calculation and does not accurately capture annualized returns. It neglects the compounding effect, a key aspect in the annualization of returns as seen in the ETF case.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 69,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Describe the steps for clearing a credit default swap",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "The counterparties are financial intermediaries that first execute the trade on an SEF (swap execution facility). Then, trade details are shared with a CCP; the novation process substitutes the original contract with another where the CCP steps into the trade and acts as the new counterparty for each original party. The CCP clears and settles the trade.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 70,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Identify one potential risk concern about the central clearing of derivatives.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "The central clearing mandate transfers the systemic risk of derivatives transactions from the counterparties, typically financial intermediaries, to the CCPs. One concern is the centralization and concentration of risks in CCPs. Careful oversight must occur to ensure that these risks are properly managed.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id: 71,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^A domestic corporate issuer seeking to finance operations in a foreign market would most likely issue:",
    options: ['foreign bonds', 'domestic bonds', 'Treasury bonds'],
    correctAnswer: 'foreign bonds', // Index of correct option
    back: "Corporate issuers often match the currency of their bond financing cash flows with that of their foreign operations using foreign bonds. The use of domestic bonds would not match the currency of the issuer’s foreign operations. A second possibility would be to issue a domestic bond and then use a swap to obtain the desired foreign currency exposure. However, this method is beyond the scope of this lesson and will be introduced later. Treasury bonds are issued by sovereign issuers.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 72,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^A bond issued by a South African company denominated in British pounds sold exclusively to investors who are legally domiciled in the United Kingdom would most likely be classified as:",
    options: ['foreign', 'Eurobond', 'domestic'],
    correctAnswer: 'foreign', // Index of correct option
    back: "Bonds sold in a country (United Kingdom) and denominated in that country’s currency (British pounds) by an entity from another country (South Africa) are referred to as foreign bonds.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 73,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Fill in the blanks. An unregulated bond issued in domestic currency outside the issuer’s national borders is known as a _______________. A bond issued simultaneously in the Eurobond market and in at least one domestic bond market is known as a ____________ bond.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "An unregulated bond issued in domestic currency outside the issuer’s national borders is known as a Eurobond. A bond issued simultaneously in the Eurobond market and in at least one domestic bond market is known as a global bond.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 74,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Identify the following statement as true or false: A bond’s coupon payment is most likely to be taxed as ordinary income.",
    options: ['True', 'False', ' '],
    correctAnswer: 'True', // Index of correct option
    back: "True. Bond interest is usually taxed at the ordinary income tax rate, which is typically the same tax rate that an individual would pay on wage or salary income.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 75,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "An issuer that would like to conserve near-term cash outflows would most likely issue a:",
    options: ['putable bond', 'callable bond', 'convertible bond'],
    correctAnswer: 'convertible bond', // Index of correct option
    back: "All else equal, an issuer would have the lowest interest payments on a convertible bond. Bondholders are often willing to accept a yield-to-maturity that is very low (or even zero) in exchange for conversion rights. Putable bonds offer lower yields than callable bonds because the put option is a benefit to the bondholder while the call option is a benefit to the issuer. However, the yields on callable and putable bonds are high compared to yields on convertibles.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 76,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^A convertible bond will closely track its conversion value if the issuer’s share price is:",
    options: ['below the conversion price', ' above the conversion price.', 'equal to the conversion price'],
    correctAnswer: ' above the conversion price.', // Index of correct option
    back: "In general, a convertible bond’s price will vary with that of the issuer’s shares. If the issuer’s share price far exceeds the conversion price, the bond’s price will more closely track its conversion value. If the share price is well below the conversion price, the convertible bond’s price will approach that of a non-convertible bond. In this case, the convertible bond would have a mix of price properties between that of a non-convertible bond and a convertible bond.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 77,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Callable and putable bond prices with the same coupon rate will behave most like an option-free equivalent bond when their YTMs are, respectively:",
    options: ['below the coupon rate and above the coupon rate.', 'above the coupon rate and below the coupon rate.', 'both near the coupon rate.'],
    correctAnswer: 'above the coupon rate and below the coupon rate.', // Index of correct option
    back: "If a callable bond’s YTM rises above its coupon rate, the call feature is less valuable and a callable bond behaves much like a non-callable bond with respect to price movements due to interest rate changes. If a putable bond’s YTM is less than its coupon rate, the put feature is less valuable and the putable bond’s price behaves like an option-free equivalent bond with respect to interest rate changes. This is the reverse of the correct relationship. If their YTMs are both near the coupon rate, both bonds will be near their price limits where the call and put features would be exercised. Their price changes would be lower in magnitude relative to a non-callable bond.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 78,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "All else equal, the bond with the greatest benefit to the issuer is a bond with:",
    options: ['a make-whole call provision.', 'no contingency provisions.', 'a fixed-price call provision.'],
    correctAnswer: 'a fixed-price call provision.', // Index of correct option
    back: "Fixed-price calls grant the issuer the right to buy back the bond at a predetermined price in the future, which is a benefit to the issuer if interest rates fall. A bond with no contingency provisions is an option-free bond and is not as beneficial to the issuer as a bond with a fixed-price call provision. A make-whole call is a contingency feature under which issuers can buy bonds back at a price usually based on the yield-to-maturity of a sovereign bond of similar maturity plus a predetermined spread. Make-whole calls are rarely executed and have little economic impact on issuers or investors.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 79,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Describe how a decrease in the consumer price index would affect the next coupon payment of a capital-indexed inflation-linked bond.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "The principal of capital-indexed inflation-linked bonds is adjusted using a price index, with coupon payments calculated using a fixed coupon rate and the adjusted principal. A decrease in the consumer price index (or deflation) will cause the principal of a capital-indexed inflation-linked bond to be adjusted downward in the next period and result in a lower coupon payment.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 80,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Compared to a bullet bond, an otherwise identical amortizing bond would most likely have:",
    options: ['lower credit risk.', 'lower reinvestment risk.', 'lower near-term cash flows.'],
    correctAnswer: 'lower credit risk.', // Index of correct option
    back: "Compared to a bullet bond, an otherwise identical amortizing bond would have early principal repayments each period instead of all principal paid at maturity, lowering exposure to the issuers credit risk. However, larger periodic payments increase reinvestment risk.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 81,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Compared to a bond with an original issue discount (OID) tax provision, an otherwise identical bond without this provision would most likely have:",
    options: ['higher taxes due at maturity.', 'the same taxes due at maturity.', 'lower taxes due at maturity.'],
    correctAnswer: 'higher taxes due at maturity.', // Index of correct option
    back: "Under the OID tax provision, the investor will recognize a prorated portion of the OID as taxable income each year and pay no capital gains tax upon maturity. Investors without an OID tax provision will recognize no taxable income until maturity, upon which they will face capital gains tax on the OID (provided there is capital gains tax in their jurisdiction).",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 82,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: " A put provision embedded in a fixed-income security:",
    options: ['leads to a lower value compared to a bullet bond.', 'is a benefit to the bondholders.', 'increases the likelihood that its issuer will be acquired.'],
    correctAnswer: 'is a benefit to the bondholders.', // Index of correct option
    back: "A put provision gives bondholders the right to sell the bonds back to the issuer at a pre-determined price on specified dates. The put provision is a benefit to bondholders because it can protect them from the risk of the price of the bond falling from, for example, rising interest rates. As put provisions are beneficial to investors, putable bonds are priced at a premium, not a discount, relative to option-free counterparts. Put provisions can deter acquirers because the exercise of putable bonds results in an immediate claim on cash, making the acquisition more expensive. Issuing bonds with put provisions is a strategy employed by some firms to deter unfriendly takeovers known as a “poison puts.”",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 83,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^A call provision embedded in a fixed-income security:",
    options: ['grants the bondholder some degree of inflation protection.', 'gives the bondholder the right but not an obligation to sell the bond.', 'is a benefit to the issuer.'],
    correctAnswer: 'is a benefit to the issuer.', // Index of correct option
    back: "A call provision gives the issuer the right to redeem all or part of the bond at a pre-determined price on specified dates. It is a benefit to the issuer because if market interest rates fall, the issuer can replace the callable bond with one with a lower interest rate. It also gives the issuer added flexibility if it has excess cash or wishes to change its capital structure in the future. This describes a putable bond, not a callable bond. If a callable bond is called, the bondholder is obliged to sell it to the issuer according to the specified terms. A call provision does not grant the bondholder inflation protection. A call would be exercised by the issuer if interest rates fall.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 84,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Gordon, an analyst of household products companies, is employed by a research boutique, Picador & Co. Based on information that she has gathered during a trip through Latin America, she believes that Hygene, Inc., a major marketer of personal care products, has generated better-than-expected sales from its new product initiatives in South America. After modestly boosting her projections for revenue and for gross profit margin in her worksheet models for Hygene, Gordon estimates that her earnings projection of US 2.00 per diluted share for the current year may be as much as 5% too low. She contacts the chief financial officer (CFO) of Hygene to try to gain confirmation of her findings from her trip and to get feedback regarding her revised models. The CFO declines to comment and reiterates management’s most recent guidance of US1.95–US2.05 for the year. Gordon decides to try to force a comment from the company by telling Picador & Co. clients who follow a momentum investment style that consensus earnings projections for Hygene are much too low; she explains that she is considering raising her published estimate by an ambitious US 0.15–US 2.15 per share. She believes that when word of an unrealistically high earnings projection filters back to Hygene’s investor relations department, the company will feel compelled to update its earnings guidance. Meanwhile, Gordon hopes that she is correct at least with respect to the earnings direction and that she will help clients who act on her insights to profit from a quick gain by trading on her advice.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "By exaggerating her earnings projections in order to try to fuel a quick gain in Hygene’s stock price, Gordon is in violation of Standard II(B). However, it would have been acceptable for Gordon to write a report that framed her earnings projection in a range of possible outcomes and outlined clearly the assumptions used in her Hygene models that took into consideration the findings from her trip through Latin America.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 85,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Fill in the blanks. Covenant violations provide bondholders recourse in several possible ways, including a change in _________ terms, such as an increase in a bond’s interest rate or security, ___________ debt payments, or ___________ of the debt agreement.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Covenant violations provide bondholders recourse in several possible ways, including a change in financial terms, such as an increase in a bond’s interest rate or security, accelerated debt payments, or termination of the debt agreement.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id: 86,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Describe the difference between affirmative and negative bond covenants.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Affirmative covenants specify what issuers are required to do, whereas negative covenants specify what issuers are prohibited from doing.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 87,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Describe the source of repayment for asset-backed securities.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "The source of repayment for asset-backed securities are cash flows from the group of loans or receivables owned by the special purpose issuer.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 88,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Explain the difference in the sources of repayment for a secured and an unsecured corporate bond.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "The sole source of repayment for unsecured corporate bonds is typically operating cash flows of the issuer, while secured corporate bonds also include specific assets as a secondary source of debt repayment in addition to the issuer’s operating cash flows.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 89,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Fill in the blanks. A downward-sloping yield curve indicates that yields-to-maturity on an issuer’s longer-term bonds are __________ than yields-to-maturity on that issuer’s shorter-term bonds.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "A downward-sloping yield curve indicates that yields-to-maturity on an issuer’s longer-term bonds are lower than yields-to-maturity on that issuer’s shorter-term bonds.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 90,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Fill in the blanks. The current yield is equal to a bond’s annual _____ divided by the bond’s price expressed as a percentage. If the bond’s price were to fall, we would expect the current yield to ____.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "The current yield is equal to a bond’s annual coupon divided by the bond’s price expressed as a percentage. If the bond’s price were to fall, we would expect the current yield to rise.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 91,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Describe the purpose of a pari passu clause in a bond indenture.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "A pari passu (“equal footing”) clause ensures that a debt obligation is treated the same as the borrower’s other senior debt instruments.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 92,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Which of the following is the appropriate order of claims in liquidation, by type of bond, in order of highest to lowest?",
    options: ['Senior unsecured, senior secured, junior', 'Senior secured, senior unsecured, junior', 'Junior, senior secured, senior unsecured'],
    correctAnswer: 'Senior secured, senior unsecured, junior', // Index of correct option
    back: "C is correct. Senior secured debts would be the highest-priority claims to be satisfied. Senior unsecured debts would be the next to receive allocations of the liquidated asset value, and junior debts would be the lowest-priority claims to be satisfied.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 93,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^A sovereign bond is usually a safer investment than a corporate bond of similar maturity issued within a country because:",
    options: ['sovereign bonds are secured by high-quality collateral, such as property and equipment.', 'corporate bonds are subject to inflation risk.', 'sovereign bonds are backed by taxation and fiscal power of the issuing government.'],
    correctAnswer: 'sovereign bonds are backed by taxation and fiscal power of the issuing government.', // Index of correct option
    back: "Sovereign bonds are backed by a national government’s taxation and fiscal power and thus usually represent the highest-credit-quality bonds in each geographic market. X is incorrect because sovereign bonds, unless specifically indexed to inflation, are also subject to inflation risk. X is incorrect because sovereign bonds are typically not secured by collateral; this is more commonly a feature of corporate bonds and asset-backed securities.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

     {
    id: 94,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "The annual coupon amount for a fixed-rate bond is calculated by:",
    options: ['multiplying its yield by the par value of the bond.', 'Multiplying its coupon rate by the par value of the bond.', 'Multiplying its coupon rate by the price of the bond.'],
    correctAnswer: 'Multiplying its coupon rate by the par value of the bond.', // Index of correct option
    back: "On each interest payment date, a fixed-rate bond issuer pays investors a coupon payment equal to the bond’s coupon rate times its par value. For periods shorter than a year, the annual coupon amount is divided into smaller equal periodic payments. For example, a bond with a par value of 100 and a coupon rate of 6% paid quarterly would pay coupon payments of (0.06 x 100)/4 = 1.5, four times per year.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:95,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following words makes the following statement correct? Market participants use derivative agreements to exchange cash flows in the future based on a(n) _________________.",
    options: ['Hedge', 'Option', 'Underlying'],
    correctAnswer: 'Underlying', // Index of correct option
    back: "Market participants use derivative agreements to exchange cash flows in the future based on an underlying. B is incorrect because option refers to a specific derivative contract type. C is incorrect because hedge refers to a specific purpose of using a derivative contract.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:96,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following is a significant difference between exchange-traded derivative (ETD) and over the counter (OTC) derivative contracts?",
    options: ['ETDs create counterparty credit risk for derivative users, while OTC derivatives do not.', 'ETDs are standardized contracts, while OTC derivatives are customized.', 'ETDs have higher transaction costs compared to OTC derivatives.'],
    correctAnswer: 'ETDs are standardized contracts, while OTC derivatives are customized.', // Index of correct option
    back: "Exchanges standardize contracts to facilitate trading volume. However, users often require specific customized features, and the OTC market can accommodate these needs. A is incorrect because exchanges bear the counterparty credit risk of derivatives. C is incorrect because ETDs have lower transaction costs compared to OTC derivatives.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:97,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: " If a corporate issuer enters into a centrally cleared OTC derivative contract, which of the following risks is likely of most concern to the issuer and other participants in this market?",
    options: ['Counterparty credit risk', 'Systemic risk', 'Interest rate risk'],
    correctAnswer: 'Systemic risk', // Index of correct option
    back: "Because all the credit risk is taken on by the CCP, all participants in this market are most concerned that the CCP is able to satisfy its obligations to all contracts. A is incorrect because interest rate risk is an underlying risk that can be hedged or managed with certain OTC derivative contracts. B is incorrect because the CCP assumes the credit risk from all parties to the contracts.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:98,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Identify one reason why an issuer may use a derivative instrument.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: " An issuer may use a derivative to offset the financial market exposure associated with a commercial transaction. An issuer may also use a derivative to offset or neutralize existing or anticipated exposure to an underlying",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:99,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Determine the correct answers to fill in the blanks: Equities are an example of a derivative ____________, and a _______________ is a legal entity entering a derivative contract.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Equities are an example of a derivative underlying, and a counterparty is a legal entity entering a derivative contract.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:100,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Describe the use of a derivative for hedging purposes.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Use of a derivative for hedging purposes involves offsetting or neutralizing an existing or anticipated exposure to an underlying, referred to as hedging.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:101,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Explain the settlement of a forward contract.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "A forward contract is a firm commitment. This contract results in a settlement payment on the maturity date equal to the difference between the current market price and a pre-agreed forward price.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:102,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Describe how and why an underlying may be used in employee compensation.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Derivatives with an equity underlying, in particular the stock of a particular issuer, may be included in the compensation of that company’s employees. Stock options are granted to provide incentives to work toward stronger corporate performance in the expectation of a higher stock price, which will cause the options to increase in value.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:103,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Explain how a UK-based importer of goods from the euro zone might use a derivative with a currency underlying to mitigate risk.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "A UK-based importer of goods from the euro zone will likely pay EUR for goods that she intends to sell for GBP. To address this currency mismatch, she may consider entering a firm commitment to purchase EUR in exchange for GBP at a pre-determined price in the future based upon terms matching the import contract to offset risk to changes in the underlying spot exchange rate (i.e., GBP depreciation against EUR)",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:104,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Taylor, a mining analyst with Bronson Brokers, is invited by Precision Metals to join a group of his peers in a tour of mining facilities in several western US states. The company arranges for chartered group flights from site to site and for modest accommodations in Spartan Motels, the only chain with accommodations near the mines, for three nights. Taylor allows Precision Metals to pick up his tab, as do the other analysts, with one exception—Adams, an employee of a large trust company who insists on following his company’s policy and paying for his hotel room himself.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "The policy of the company where Adams works complies closely with Standard I(B) by avoiding even the appearance of a conflict of interest, but Taylor and the other analysts did not necessarily violate Standard I(B). In general, when allowing companies to pay for travel and/or accommodations in these circumstances, members and candidates must use their judgment. They must be on guard that such arrangements do not impinge on a member’s or candidate’s independence and objectivity. In this example, the trip was strictly for business and Taylor was not accepting irrelevant or lavish hospitality. The itinerary required chartered flights, for which analysts were not expected to pay. The accommodations were modest. In the final analysis, members and candidates must consider both whether they can remain objective and whether their integrity might be perceived by their clients to have been compromised.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:105,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Dillon, an analyst in the corporate finance department of an investment services firm, is making a presentation to a potential new business client that includes the promise that her firm will provide full research coverage of the potential client.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Dillon may agree to provide research coverage, but she must not commit her firm’s research department to providing a favorable recommendation. The firm’s recommendation (favorable, neutral, or unfavorable) must be based on an independent and objective investigation and analysis of the company and its securities.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:106,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Fritz is an equity analyst at Hilton Brokerage who covers the mining industry. He has concluded that the stock of Metals & Mining is overpriced at its current level, but he is concerned that a negative research report will hurt the good relationship between Metals & Mining and the investment banking division of his firm. In fact, a senior manager of Hilton Brokerage just sent him a copy of a proposal his firm made to Metals & Mining to underwrite a debt offering. Fritz needs to produce a report right away and is concerned about issuing a less-than-favorable rating.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Fritz’s analysis of Metals & Mining must be objective and based solely on consideration of company fundamentals. Any pressure from other divisions of his firm is inappropriate. This conflict could have been eliminated if, in anticipation of the offering, Hilton Brokerage had placed Metals & Mining on a restricted list.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:107,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Fritz is an equity analyst at Hilton Brokerage who covers the mining industry. Fritz has concluded that Metals & Mining stock is overvalued at its current level, but he is concerned that a negative research report might jeopardize a close rapport that he has nurtured over the years with Metals & Mining’s CEO, chief financial officer, and investment relations officer. Fritz is concerned that a negative report might also result in management retaliation—for instance, cutting him off from participating in conference calls when a quarterly earnings release is made, denying him the ability to ask questions on such calls, and/or denying him access to top management for arranging group meetings between Hilton Brokerage clients and top Metals & Mining managers.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Fritz’s analysis must be objective and based solely on consideration of company fundamentals. Any pressure from Metals & Mining is inappropriate. To support the integrity of his conclusions, Fritz should fully document his work, including how his investment recommendation is based on relative valuation.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:108,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^In her role supporting the sales effort of a corporate bond department, Warner offers credit guidance to fixed-income investors. Her compensation is closely linked to the performance of the corporate bond department. Near the quarter’s end, Warner’s firm has a large inventory position in the bonds of Milton, Ltd., and has been unable to sell the bonds because of Milton’s recent announcement of an operating problem. Salespeople have asked her to contact large clients to push the bonds.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Unethical sales practices create significant potential violations of the Code and Standards. Warner’s opinion of the Milton bonds must not be affected by internal pressure or compensation. In this case, Warner must refuse to push the Milton bonds unless she is able to justify that the market price has already adjusted for the operating problem.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:109,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Jorund, a securities analyst following airline stocks, is a rising star at her firm. Her boss has been carrying a “buy” recommendation on International Airlines and asks Jorund to take over coverage of the airline. He tells Jorund that under no circumstances should the prevailing buy recommendation be changed.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Jorund must be independent and objective in her analysis of International Airlines. If she believes that her boss’s instructions have compromised her, she has two options: She can tell her boss that she cannot cover the company under these constraints, or she can take over coverage of the company, reach her own independent conclusions, and if they conflict with her boss’s opinion, share the conclusions with her boss or other supervisors in the firm so that they can make appropriate recommendations. Jorund must issue only recommendations that reflect her independent and objective opinion.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:110,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Grant directs a large amount of his commission business to a New York–based brokerage house. In appreciation for all the business, the brokerage house gives Grant two tickets to the World Cup in South Africa, two nights at a nearby resort, several meals, and transportation via limousine to the game.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Grant violated Standard I(B) because accepting these substantial gifts may impede his independence and objectivity. Members and candidates must not solicit or accept gifts, contributions, or other compensation that affects their independence and objectivity or that reasonably could be expected to influence their decision-making process. Best practice is to avoid situations that might cause or be perceived to cause a loss of independence or objectivity in recommending investments or taking investment action. By accepting the trip, Grant created a conflict of interest and opened himself up to the accusation that he may give the broker favored treatment in return. At a minimum, Grant must disclose this conflict to his employer and clients.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:111,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Green manages the portfolio of Knowlden, a client of Tisbury Investments. Green achieves an annual return for Knowlden that is consistently better than that of the benchmark she and the client previously agreed to. As a reward, Knowlden offers Green two tickets to Wimbledon and the use of Knowlden’s flat in London for a week. Green discloses this gift to her supervisor at Tisbury.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Green is in compliance with Standard I(B) because she disclosed the gift from one of her clients. Members and candidates may accept bonuses or gifts from clients as long as they disclose them to their employer because gifts in a client relationship are deemed less likely to affect a member’s or candidate’s objectivity and independence than gifts in other situations. Disclosure is required, however, so that supervisors can monitor such situations to guard against employees favoring a gift-giving client to the detriment of other fee-paying clients (such as by allocating a greater proportion of IPO stock to the gift-giving client’s portfolio).",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:112,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^____________ make permanent capital available to issuers. (debtholders, shareholders)",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Shareholders make permanent capital available to issuers. Debtholders is incorrect. Debt has a finite maturity, though it can be far in the future.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:113,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^____________ have a residual claim against a firm’s cash flows. (debtholders, shareholders)",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Shareholders have a residual claim against a firm’s cash flows. Debtholders is incorrect. Debtholders have a priority claim over shareholders to a firm’s cash flows and assets.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:114,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "____________ have a residual claim against a firm’s cash flows. (debtholders, shareholders)",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Shareholders have a residual claim against a firm’s cash flows. Debtholders is incorrect. Debtholders have a priority claim over shareholders to a firm’s cash flows and assets.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:115,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^The shareholder theory of corporate governance is _______________ than the stakeholder theory. (narrower, broader)",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "The shareholder theory of corporate governance is narrower than the stakeholder theory. Stakeholders are groups and individuals with a vested interest in a firm’s success and include, but are not limited to, shareholders.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:116,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "ESG considerations are an explicit objective in the _____________ theory of corporate governance. (shareholder, stakeholder)",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "ESG considerations are an explicit objective in the stakeholder theory of corporate governance. The stakeholder theory seeks to balance the interests of shareholders with the interests of a broader group that relate to ESG considerations.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:117,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^The estimated impact of ESG factors on corporate issuers’ financial and share price performance has _________________ over time. (decreased, remained the same, increased)",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "The estimated impact of ESG factors on corporate issuers’ financial and share price performance has increased over time. This impact is the result of changing consumer and investor preferences, increased regulations and taxes related to ESG factors, and the rising threat of climate change.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:118,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^ESG factors are increasingly recognized as _______________ by analysts. (quantifiable, qualitative)",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "ESG factors are increasingly recognized as quantifiable by analysts. Historically, ESG factors were considered negative externalities with no direct effect on firms’ financial statements. Increasingly, analysts are quantifying the effects of ESG factors and including them in firm valuation and investment decision-making.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:119,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Corporate equity and debt holders share the same investor perspective with respect to:",
    options: ['investment risk.', 'maximum loss.', 'return potential.'],
    correctAnswer: 'maximum loss.', // Index of correct option
    back: "For both equity and debt holders, their initial investment represents their maximum possible loss. The return potential is theoretically unlimited for equity holders, while it is capped for debtholders. Equity holders are exposed to a higher level of investment risk, as they hold a residual claim on the firm’s cash flows that is lower in priority to the debtholders’ claim.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:120,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following groups has a residual claim on an issuer’s cash flows?",
    options: ['Employees', 'Debtholders', 'Shareholders'],
    correctAnswer: 'Shareholders', // Index of correct option
    back: "Shareholders are residual claimants to a firm’s cash flows and receive discretionary distributions after priority claims (e.g., employee compensation, supplier payments, interest expenses, and taxes) are met.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:121,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Which is more sensitive to changes in firm value: debt or equity? Explain your answer.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Equity is more sensitive to changes in firm value, because debtholders have fixed, priority claims while equity holders have residual claims whose value is contingent on future firm profits. On the one hand, if firm value increases, residual value accrues to shareholders while debtholder payments do not change. On the other hand, reductions in firm value fall first on equity holders. If firm value falls below debt value and the firm is declared insolvent, equity holders typically receive nothing and debtholders take control of the firm and often seek to liquidate its assets.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:122,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^All of the following are characteristics of debt except:",
    options: ['priority in payment.', 'limited liability.', 'unlimited return.'],
    correctAnswer: 'unlimited return.', // Index of correct option
    back: "B is correct. Shareholders, not debtholders, have the potential for unlimited return. A is incorrect. Debtholders and shareholders both have limited liability. C is incorrect. Debtholders have a priority claim over shareholders to a firm’s cash flows.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:123,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^All else being equal, a jurisdiction increasing its corporate income tax rate would most likely lead to ____________________ (lower/higher/the same) use of debt financing by issuers.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Higher. An increase in the corporate income tax rate would likely result in a higher mix of debt. Interest payments on debt are tax deductible, so an increase in the tax rate would reduce the after-tax cost of debt financing, all else being equal, thus making debt financing relatively more attractive than equity financing.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:124,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Describe the risk transfer process in OTC derivative markets.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "OTC dealers, known as market makers, typically enter into offsetting transactions with one another to transfer the risk of derivative contracts entered with end users.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:125,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Determine the correct answers to fill in the blanks: ____________ involves the payment of final amounts and/or delivery of securities or physical commodities, while __________ is the process of verifying the execution of a transaction, exchange of payments, and recording the participants.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Settlement involves the payment of final amounts and/or delivery of securities or physical commodities, while clearing is the process of verifying the execution of a transaction, exchange of payments, and recording the participants.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:126,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Identify which of the following choices is most likely an alternative investment:",
    options: ['An investment in a hedge fund focused on traditional assets', 'Shares in a manufacturing firm traded on the Bursa Malaysia exchange', 'A euro foreign exchange future purchased on the Chicago Mercantile exchange'],
    correctAnswer: 'An investment in a hedge fund focused on traditional assets', // Index of correct option
    back: "An investment in a hedge fund, even one that purchases traditional exchange-traded assets, is considered an alternative investment. B is incorrect because shares traded on a public exchange, such as the Bursa Malaysia exchange, are considered traditional, not alternative, investments. C is incorrect because a euro foreign exchange future purchased on a public exchange, such as the Chicago Mercantile exchange, is considered a traditional, not an alternative, investment.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:127,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "An advantage of investing in alternative investments most likely is:",
    options: ['higher expected returns', 'low investment fees.', 'high liquidity.'],
    correctAnswer: 'higher expected returns', // Index of correct option
    back: "Investors are often attracted to alternative investments seeking greater diversification and/or higher expected returns. A is incorrect because investors usually face longer investment periods, reduced liquidity, and less efficient markets with alternative investments than with more traditional assets. B is incorrect because alternative investments often carry higher fees, including performance and/or incentive fees.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:128,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Investors with limited experience most likely enter into alternative investments through:",
    options: ['co-investing', 'direct investing', 'fund investing.'],
    correctAnswer: 'fund investing.', // Index of correct option
    back: "Investors with limited resources and/or experience generally enter into alternative investments through fund investing, where the investor contributes capital to a fund and the fund identifies, selects, and makes investments on the investor’s behalf. A is incorrect because co-investing is more appropriate for investors who already have some experience investing in funds; in co-investing, the investor invests in assets indirectly through the fund but also possesses rights (known as co-investment rights) to invest directly in the same assets. C is incorrect because direct investing, which occurs when an investor makes a direct investment in an asset without the use of an intermediary, is typically reserved for larger and more sophisticated investors.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:129,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "When an investor invests in an asset without the use of an intermediary, it is called:",
    options: ['"co-investing.', 'direct investing.', '"fund investing.'],
    correctAnswer: 'direct investing.', // Index of correct option
    back: "In direct investing, an investor makes a direct investment in an asset without the use of an intermediary. A is incorrect because in co-investing, an investor invests in assets indirectly through a fund but also possesses rights (known as co-investment rights) to invest directly in the same assets. B is incorrect because for fund investing, an investor contributes capital to a fund and the fund, not the investor, identifies, selects, and makes investments on the investor’s behalf.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:130,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which statement regarding alternative investment partnership structures is most accurate?",
    options: ['The fund manager has limited liability for anything that goes wrong.', 'The fund manager is a limited partner, and investors are general partners.', 'Investors’ upfront cash outflow can be a small portion of their total commitment to the partnership.'],
    correctAnswer: 'Investors’ upfront cash outflow can be a small portion of their total commitment to the partnership.', // Index of correct option
    back: "Limited partners (LPs) are outside investors who own a fractional interest in the partnership based on the amount of their initial investment and the terms set out in the partnership documentation. LPs commit to future investments, and their upfront cash outflow can be a small portion of their total commitment to the fund. A is incorrect because the fund manager is the fund’s general partner (GP) who runs the business and theoretically bears unlimited liability for anything that goes wrong. B is incorrect because the fund manager is the fund’s general partner, not a limited partner, and the investors are the limited partners.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:131,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^After failing to meet the hurdle rate, which of the following would a general partner still most likely receive as compensation?",
    options: ['Carried interest', 'Management fee', 'Committed capital'],
    correctAnswer: 'Management fee', // Index of correct option
    back: "Alternative investment funds are usually structured with a management fee typically ranging from 1% to 2% of assets under management (e.g., for hedge funds) or 1% to 2% of committed capital (e.g., for private equity funds). (Committed capital is the total amount of money that the limited partners have committed to the fund’s future investments.) A performance fee (also referred to as an incentive fee, carried interest, or carry) is applied based on excess returns. The partnership agreement usually specifies that the performance fee is earned only after the fund achieves a return known as a “hurdle rate.” The hurdle rate is a minimum rate of return that the general partner must exceed in order to earn the performance fee. A is incorrect because “carried interest” is another name for a performance fee, which is earned only after the fund achieves its hurdle rate. C is incorrect because committed capital is the total amount of money that the limited partners have committed to the fund’s future investments, not a fee to the general partner.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:209,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Compensation structures for alternative investments most likely are:",
    options: ['less complex than those of traditional investments.', 'equally complex as those of traditional investments.', 'more complex than those of traditional investments.'],
    correctAnswer: 'more complex than those of traditional investments.', // Index of correct option
    back: " The illiquidity, complexity, and long-term nature of alternative investments require more complex structures to bridge potential gaps between manager and investor interests. Alternative investment structures may explicitly address both the roles and responsibilities of investors and managers to address these gaps. In addition, alternative investment structures tailor the distribution of returns between these two parties to minimize the divergence of incentives between manager and investor. A is incorrect because the compensation structures for alternative investments are more complex, not less complex, than those for traditional investments. B is incorrect because the compensation structures for alternative investments are more complex than, not equally complex as, those for traditional investments.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:132,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^Identify the following statement as true or false: Limited partners (LPs) are involved in the management of the alternative investment fund in which they invest; they assist the general partner (GP) in the operations and decisions of the fund.",
    options: ['True', 'False', 'Neither'],
    correctAnswer: 'False', // Index of correct option
    back: "False. LPs play passive roles and are not involved in the management of the fund (although co-investment rights allow LPs to make additional direct investments in the portfolio companies); the operations and decisions of the fund are controlled solely by the GP.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:133,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Determine the correct answers to fill in the blanks: A ____________agrees to manage a fund’s operations under an agreed standard of care and to perform such activities as buying or selling assets, borrowing funds, establishing reserves, or entering into contracts on behalf of the fund. A ____________________ establishes the terms of a limited partnership and governs the actions and decisions of the limited partnership.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "A general partner agrees to manage a fund’s operations under an agreed standard of care and to perform such activities as buying or selling assets, borrowing funds, establishing reserves, or entering into contracts on behalf of the fund. A limited partnership agreement (LPA) establishes the terms of a limited partnership and governs the actions and decisions of the limited partnership.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:134,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: " ^The coupon rate for a floating rate note (FRN) is composed of a market reference rate and:",
    options: ['a credit rating.', 'an issuer-specific spread.', 'The yield on a fixed-rate benchmark bond.'],
    correctAnswer: 'an issuer-specific spread.', // Index of correct option
    back: "An FRN coupon rate comprises a market reference rate (MRR) and an issuer-specific spread that is usually constant and set at the time of issuance, while the MRR resets periodically based on market factors. As the MRR changes, the FRN coupon rate and interest payment change accordingly. Incorrect. While the issuer’s credit rating may be a determinant of an FRN’s spread over the MRR, a credit rating is a letter-grade assessment of credit risk and is not directly involved in the calculation of the coupon rate. Incorrect. The yield on a fixed-rate benchmark bond would reflect top-down factors that determine interest rates, such as real growth and expected inflation, which are already considered in the MRR.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:135,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: " ^Calculate the amount of the tax disadvantage (in euros) Auchan has in its corporate form compared to if it were organized as a limited partnership. Recall that Auchan’s pre-tax profit was €838 million, the corporate tax rate was 31.5%, the personal income tax rate was 30%, and all after-tax profits were distributed.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "If Auchan were organized as a limited partnership, its pre-tax profit would be passed through to the owner(s) and taxes would only be paid at the personal level. Thus, total taxes paid would be €251.4 million (= €838 million × 0.30), or €184.8 million lower than total taxes paid under the corporate organizational form, and this tax of €251.4 million would be paid regardless of whether the partnership distributed the profit to partners.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:136,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "1. In September 2017, Sea Ltd, the Singapore-based technology company, filed a registration statement with the US SEC to register its initial public offering of securities (American Depositary Shares, each representing one Class A Ordinary Share) on the New York Stock Exchange. In addition to a large amount of financial information, the registration statement provided over 50 pages of discussion on Sea Ltd.’s business and industry.",
    options: ['"A. Underwriters’ fairness opinion of the offering', '"B. Assessment of risk factors involved in the business', '"C. Projected cash flows and earnings for the business'],
    correctAnswer: '"B. Assessment of risk factors involved in the business', // Index of correct option
    back: "B is correct. Information provided by companies in registration statements typically includes disclosures about the securities being offered for sale; the relationship of these new securities to the issuer’s other capital securities; the information typically provided in the annual filings; recent audited financial statements; and risk factors involved in the business. Companies provide information useful in developing projected cash flows and earnings but do not typically include these in the registration statement, nor do they provide opinions of the underwriters.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:137,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A public company acquires a private company. Is the acquired company public or private after the acquisition? Explain the rationale for your choice.",
    options: ['Private', 'Public', 'Neither'],
    correctAnswer: 'Public', // Index of correct option
    back: "Even though the acquired company will not have its own shares, the shareholders of the acquirer own the formerly private company, though the percentage of assets of the combined company attributable to the acquired company may be small. The acquirer’s board of directors and management now operate the newly acquired company.",
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:138,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Identify a major reason why a national government would be a 100% shareholder in a corporate issuer, and discuss two factors that may cause a national government to reduce its ownership in a state-owned company.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "A national government may choose to be the 100% owner of a company that provides public goods to the national economy, such as infrastructure and public safety, that would either not be provided by private means or be delivered inequitably or inefficiently. In some cases, a country may have natural resources, such as crude oil, and the national government may use a wholly owned corporation for production and to invest profits in ways that benefit its country. Two possible reasons that a country may reduce its ownership in a state-owned company include (1) opportunities to bring in foreign capital and diversify the country’s economy, such as the case highlighted by the Saudi Aramco example, and (2) a push for privatization and deregulation to potentially lower costs through competition and motivate innovation, as highlighted by the postal services examples.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:139,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Herrero recently left his job as a research analyst for a large investment adviser. While looking for a new position, he was hired as a contractor by an investor relations firm to write a research report on one of its clients, a small educational software company. The investor relations firm hopes to generate investor interest in the technology company. The firm will pay Herrero a flat fee plus a bonus if any new investors buy stock in the company as a result of Herrero’s report.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "If Herrero accepts this payment arrangement, he will be in violation of Standard I(B) because the compensation arrangement can reasonably be expected to compromise his independence and objectivity. Herrero will receive a bonus for attracting investors, which provides an incentive to draft a positive report regardless of the facts and to ignore or play down any negative information about the company. Herrero should accept only a flat fee that is not tied to the conclusions or recommendations of the report. Issuer-paid research that is objective and unbiased is acceptable under certain circumstances as long as the analyst takes steps to maintain his or her objectivity and includes in the report proper disclosures regarding potential conflicts of interest.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:140,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Scott is a performance analyst who is responsible for analyzing the performance of external managers for her firm. While completing her quarterly analysis, Scott notices a change in one manager’s reported composite construction. The change concealed the bad performance of a particularly large account by placing that account into a new residual composite. This change allowed the manager to remain at the top of the list of manager performance. Scott knows her firm has a large allocation to this manager, and the fund’s manager is a close personal friend of the CEO. She needs to deliver her final report but is concerned about pointing out the composite change.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Scott is a performance analyst who is responsible for analyzing the performance of external managers for her firm. While completing her quarterly analysis, Scott notices a change in one manager’s reported composite construction. The change concealed the bad performance of a particularly large account by placing that account into a new residual composite. This change allowed the manager to remain at the top of the list of manager performance. Scott knows her firm has a large allocation to this manager, and the fund’s manager is a close personal friend of the CEO. She needs to deliver her final report but is concerned about pointing out the composite change.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:141,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^What is SOFR?",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "SOFR = Secured Overnight Financing Rate is a widely used benchmark for interest rate in dollar denominated financial markets as well as a market-based reference rate that can change over time.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

    {
    id:142,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Identify the two defining properties of probability, including mutually exclusive and exhaustive events, and compare and contrast empirical, subjective, and a priori probabilities.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "The two properties of probability are as follows: The sum of the probabilities of all possible mutually exclusive events is 1. The probability of any event cannot be greater than 1 or less than 0. A priori probability measures predetermined probabilities based on well-defined inputs; empirical probability measures probability from observations or experiments; and subjective probability is an informed guess.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:143,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^Explain an interest rate as the sum of a real risk-free rate and premiums that compensate investors for bearing distinct types of risk.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "The real risk-free rate is a theoretical rate on a single-period loan when there is no expectation of inflation. Nominal risk-free rate = real risk-free rate + expected inflation rate. Securities may have several risks, and each increases the required rate of return. These include default risk, liquidity risk, and maturity risk. The required rate of return on a security = real risk-free rate + expected inflation + default risk premium + liquidity premium + maturity risk premium.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:144,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Calculate and interpret the future value (FV) and present value (PV) of a single sum of money, an ordinary annuity, an annuity due, a perpetuity (PV only), and a series of unequal cash flows.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Future value: FV = PV(1 + I/Y)N Present value: PV = FV / (1 + I/Y)N An annuity is a series of equal cash flows that occurs at evenly spaced intervals over time. Ordinary annuity cash flows occur at the end of each time period. Annuity due cash flows occur at the beginning of each time period. Perpetuities are annuities with infinite lives (perpetual annuities): PVperpetuity = PMT/I/Y The present (future) value of any series of cash flows is equal to the sum of the present (future) values of the individual cash flows.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:145,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "All else equal, in the fiscal year when long-lived equipment is purchased:",
    options: ['cash from operations decreases.', 'depreciation expense increases', 'net income is reduced by the amount of the purchase'],
    correctAnswer: 'depreciation expense increases', // Index of correct option
    back: "In the fiscal year when long-lived equipment is purchased, the assets on the balance sheet increase and depreciation expense on the income statement increases because of the new long-lived asset.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:146,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "For the year ended 31 December 2018, Shopalot Company had net income of USD1,950,000. The company had 1,500,000 shares of common stock outstanding, no preferred stock, and no convertible financial instruments. What is Shopalot’s basic EPS?",
    options: [' ', ' ', ' '],
    correctAnswer: 'Shopalot’s basic EPS is USD1.30 (USD1,950,000 divided by 1,500,000 shares).', // Index of correct option
    back: "", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:147,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^For the year ended 31 December 2018, Bright-Warm Utility Company (fictitious) had net income of USD1,750,000. The company had an average of 500,000 shares of common stock outstanding, 20,000 shares of convertible preferred, and no other potentially dilutive securities. Each share of preferred pays a dividend of USD10 per share, and each is convertible into five shares of the company’s common stock. Calculate the company’s basic and diluted EPS.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "If the 20,000 shares of convertible preferred had each converted into five shares of the company’s common stock, the company would have had an additional 100,000 shares of common stock (five shares of common for each of the 20,000 shares of preferred). If the conversion had taken place, the company would not have paid preferred dividends of USD200,000 (USD10 per share for each of the 20,000 shares of preferred). As shown in Exhibit 14, the company’s basic EPS was USD3.10 and its diluted EPS was USD2.92.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:148,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Oppnox Company (fictitious) reported net income of USD750,000 for the year ended 31 December 2018. The company had a weighted average of 690,000 shares of common stock outstanding. In addition, the company has only one potentially dilutive security: USD50,000 of 6 percent convertible bonds, convertible into a total of 10,000 shares. Assuming a tax rate of 30 percent, calculate Oppnox’s basic and diluted EPS.",
    options: [' ', ' ', ' '],
    correctAnswer: 'If the debt securities had been converted, the debt securities would no longer be outstanding and instead, an additional 10,000 shares of common stock would be outstanding. Also, if the debt securities had been converted, the company would not have paid interest of USD3,000 on the debt, so net income available to common shareholders would have increased by USD2,100 [= USD3,000(1 – 0.30)] on an after-tax basis. Exhibit 15 illustrates the calculation of diluted EPS using the if-converted method for convertible debt.', // Index of correct option
    back: "", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:149,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Hihotech Company (fictitious) reported net income of USD2.3 million for the year ended 30 June 2018 and had a weighted average of 800,000 common shares outstanding. At the beginning of the fiscal year, the company has outstanding 30,000 options with an exercise price of USD35. No other potentially dilutive financial instruments are outstanding. Over the fiscal year, the company’s market price has averaged USD55 per share. Calculate the company’s basic and diluted EPS.",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "Using the treasury stock method, we first calculate that the company would have received USD1,050,000 (USD35 for each of the 30,000 options exercised) if all the options had been exercised. The options would no longer be outstanding; instead, 30,000 shares of common stock would be outstanding. Under the treasury stock method, we assume that shares would be repurchased with the cash received upon exercise of the options. At an average market price of USD55 per share, the USD1,050,000 proceeds from option exercise, the company could have repurchased 19,091 shares. Therefore, the incremental number of shares issued is 10,909 (calculated as 30,000 minus 19,091). For the diluted EPS calculation, no change is made to the numerator. As shown in Exhibit 16, the company’s basic EPS was USD2.88 and the diluted EPS was USD2.84.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:150,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "For the year ended 31 December 2018, Dim-Cool Utility Company (fictitious) had net income of USD1,750,000. The company had an average of 500,000 shares of common stock outstanding, 20,000 shares of convertible preferred, and no other potentially dilutive securities. Each share of preferred pays a dividend of USD10 per share, and each is convertible into three shares of the company’s common stock. What was the company’s basic and diluted EPS?",
    options: [' ', ' ', ' '],
    correctAnswer: 'If the 20,000 shares of convertible preferred had each converted into three shares of the company’s common stock, the company would have had an additional 60,000 shares of common stock (three shares of common for each of the 20,000 shares of preferred). If the conversion had taken place, the company would not have paid preferred dividends of USD200,000 (USD10 per share for each of the 20,000 shares of preferred). The effect of using the if-converted method would be EPS of USD3.13, as shown in Exhibit 17. Because this is greater than the company’s basic EPS of USD3.10, the securities are said to be antidilutive and the effect of their conversion would not be included in diluted EPS. Diluted EPS would be the same as basic EPS (i.e., USD3.10).', // Index of correct option
    back: "", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:151,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^In which part of the investment life cycle of a private equity investment should investors generally expect a positive cash flow?",
    options: ['Capital commitment', 'Capital deployment', 'Capital distribution'],
    correctAnswer: 'Capital distribution', // Index of correct option
    back: "In the initial capital commitment phase, fees and expenses are immediately incurred prior to capital deployment, and assets may generate little or no income during this first phase. In the capital deployment phase, cash outflows typically exceed inflows as funds are deployed. Only in the capital distribution phase can excess income be generated from the invested properties and substantial capital gains be realized upon the sale of assets.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:152,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^ Why is IRR preferred for performance measurement for alternative investments?",
    options: ['IRR takes into account the timing of cash flows in long-lived alternative investments.', 'IRR is easy and intuitive to calculate.', 'IRR is commonly used for other asset classes.'],
    correctAnswer: 'IRR takes into account the timing of cash flows in long-lived alternative investments.', // Index of correct option
    back: "IRR is seldom used to measure investment performance of other asset classes with publicly quoted market prices. Although IRR is complicated to calculate and involves assumptions on opportunity costs and reinvestment rates, it is the best metric to evaluate long-lived alternative investments because it takes into account the unique timing of cash flows in the investment life cycle of alternative investments.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:153,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements regarding hedge fund fee structure is correct?",
    options: ['The management and performance fee rates are always the same for all investors in the same fund.', 'The periodic returns of all investors in the same fund must be identical.', 'Hedge funds usually charge a performance fee based on a percentage of periodic return above a certain threshold.'],
    correctAnswer: 'Hedge funds usually charge a performance fee based on a percentage of periodic return above a certain threshold.', // Index of correct option
    back: "A hedge fund usually charges both a flat management fee and an additional performance fee based on a percentage of periodic fund returns. Periodic performance results may vary based on which investor has invested and when the investor invested into the fund. Besides, a particular investor may face significantly lower incentive fees if she invests more capital in a fund at an earlier phase or is willing to accept greater restrictions on redemptions.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:154,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "^A $100 million hedge fund charges all its investors a 2% management fee and a 20% performance fee if the periodic return, net of management fee, exceeds a 5% hard hurdle rate. All fees are deducted based on the end-of-year value. If the fund makes a gross return (before fees) of 8% for the year, what is the investor’s return, net of fees, closest to (ignoring any high-water mark provisions)?",
    options: ['5.67%', '4.67%', '5.84%'],
    correctAnswer: '5.67%', // Index of correct option
    back: "B is correct. If the hedge fund makes 8% gross return for the year, its net asset value has grown to $108 million before any fees are deducted. Management fee = $108 × 2% = $2.16 million. Performance fee = [($108 – $2.16) – ($100 × $1.05%)] × 20% = $0.168 million. Net asset value after fee deduction = $108 – $2.16 – $0.168 = $105.672 million. Net investor return = ($105.672 – $100)/$100 = 5.67%.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:155,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A €100 million private equity fund has a preferred return of 5% per annum, 20% carried interest with full catch-up, and standard clawback clauses. The fund realizes a gross gain of 50% in two years before it distributes all its capital back to its LPs. Ignoring management fees, the total carried interest to the GP for the two years is closest to:",
    options: ['€8 million.', '€16 million.', '€10 million.'],
    correctAnswer: '€10 million.', // Index of correct option
    back: "After two years, the net asset value of the fund has grown to €100 million × 150% = €150 million shortly before distribution. The preferred return to the LPs for the two years totaled €100 million × 5% × 2 = €10 million. (Note that annual preferred return is typically not compounded.) Next, the GP is allowed full catch-up until the GP’s carried interest has caught up to the 20% of the total profit accounted for so far, or €2.5 million (€10 million/0.8 × 0.2). The remaining profit of 50 – 10 – 2.5 = €37.5 million is then split 80/20 between the LPs and GP; that is, the GP will get another €7.5 million (€37.5 million × 20%). Therefore, the total carried interest to the GP is 2.5 + 7.5 = €10 million, which is exactly 20% of the €50 million gain.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:156,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following is not a factor that makes comparison of performance between alternative investments and public securities difficult?",
    options: ['The fair value of portfolio positions in alternative investments may not be readily available.', 'The use of leverage in alternative investments magnifies their risk and return measures.', 'Alternative investments charge higher fees.'],
    correctAnswer: 'Alternative investments charge higher fees.', // Index of correct option
    back: "Although an alternative investment may charge a higher fee, it is not the absolute fee level but the complexity of the fee arrangement that makes alternative investment appraisal unique compared to other common asset classes. Alternative investments often involve the use the of explicit leverage, which has the effect of magnified gains and losses. Alternative assets are often characterized by illiquidity with unobservable market prices, making performance appraisal over time and periodic comparison with common asset classes challenging.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:157,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Describe the J-curve effect in alternative investments.",
    options: [' ', ' ', ' '],
    correctAnswer: 'The J-curve effect in alternative investments describes the initial negative return in the capital commitment phase followed by an acceleration of returns through the capital deployment phase. Returns often level off as capital is distributed to investors, investments are sold, and the fund is closed.', // Index of correct option
    back: "The J-curve effect in alternative investments describes the initial negative return in the capital commitment phase followed by an acceleration of returns through the capital deployment phase. Returns often level off as capital is distributed to investors, investments are sold, and the fund is closed.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:158,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "If the market return of underlying portfolio positions is expected to be 10% and the fund manager adds 100% explicit leverage to its capital at a borrowing rate of 3%, what is the expected leveraged return?",
    options: [' ', ' ', ' '],
    correctAnswer: 'rL = r + (Vb/Vc)(r – rb) = 0.10 + (100/100)(0.10 – 0.03) = 17%.', // Index of correct option
    back: "", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:159,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "AWJ Capital is a hedge fund with $100 million of initial investment capital. It charges a 2% management fee based on year-end AUM and a 20% incentive fee. In its first year, AWJ Capital has a 30% return. Assume management fees are calculated using end-of-period valuation. 1. What are the fees earned by AWJ if the incentive and management fees are calculated independently? What is an investor’s effective return given this fee structure?",
    options: [' ', ' ', ' '],
    correctAnswer: '$130 million × 2% = $2.6 million management fee. ($130 million − $100 million) × 20% = $6 million incentive fee. Total fees to AWJ Capital = $8.6 million.', // Index of correct option
    back: "$130 million × 2% = $2.6 million management fee. ($130 million − $100 million) × 20% = $6 million incentive fee. Total fees to AWJ Capital = $8.6 million. Investor return = ($130 million − $100 million − $8.6 million)/$100 million = 21.4%.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:160,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^AWJ Capital is a hedge fund with $100 million of initial investment capital. It charges a 2% management fee based on year-end AUM and a 20% incentive fee. In its first year, AWJ Capital has a 30% return. Assume management fees are calculated using end-of-period valuation. 2. What are the fees earned by AWJ assuming that the incentive fee is calculated from the return net of the management fee? What is an investor’s net return given this fee structure?",
    options: [' ', ' ', ' '],
    correctAnswer: '$130 million × 2% = $2.6 million management fee.($130 million − $100 million − $2.6 million) × 20% = $5.48 million incentive fee.Total fees to AWJ Capital = $8.08 million.Investor return = ($130 million − $100 million − $8.08 million)/$100 million = 21.92%.', // Index of correct option
    back: "$130 million × 2% = $2.6 million management fee.($130 million − $100 million − $2.6 million) × 20% = $5.48 million incentive fee.Total fees to AWJ Capital = $8.08 million.Investor return = ($130 million − $100 million − $8.08 million)/$100 million = 21.92%.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:161,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^AWJ Capital is a hedge fund with $100 million of initial investment capital. It charges a 2% management fee based on year-end AUM and a 20% incentive fee. In its first year, AWJ Capital has a 30% return. Assume management fees are calculated using end-of-period valuation.3. If the fee structure specifies a hurdle rate of 5% and the incentive fee is based on returns in excess of the hurdle rate, what are the fees earned by AWJ assuming the performance fee is calculated net of the management fee? What is an investor’s net return given this fee structure?",
    options: [' ', ' ', ' '],
    correctAnswer: '$130 million × 2% = $2.6 million management fee. ($130 million − $100 million − $5 million − $2.6 million) × 20% = $4.48 million incentive fee. Total fees to AWJ Capital = $7.08 million.  Investor return = ($130 million − $100 million − $7.08 million)/$100 million = 22.92%.', // Index of correct option
    back: "$130 million × 2% = $2.6 million management fee. ($130 million − $100 million − $5 million − $2.6 million) × 20% = $4.48 million incentive fee. Total fees to AWJ Capital = $7.08 million.  Investor return = ($130 million − $100 million − $7.08 million)/$100 million = 22.92%.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:162,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "^AWJ Capital is a hedge fund with 100 million of initial investment capital. It charges a 2 percent management fee based on year-end AUM and a 20% incentive fee. In its first year, AWJ Capital has a 30% return. Assume management fees are calculated using end-of-period valuation. 4. In the second year, the fund value declines to $110 million. The fee structure is as specified for Question 1 but also includes the use of a high-water mark (computed net of fees). What are the fees earned by AWJ in the second year? What is an investor’s net return for the second year given this fee structure?",
    options: [' ', ' ', ' '],
    correctAnswer: '$110 million × 2% = $2.2 million management fee. No incentive fee because the fund has declined in value. Total fees to AWJ Capital = $2.2 million. Investor return = ($110 million − $2.2 million − $121.4 million)/$121.4 million = –11.20%.  The beginning capital position in the second year for the investors is $130 million − $8.6 million = $121.4 million. The ending capital position at the end of the second year is $110 million − $2.2 million = $107.8 million.', // Index of correct option
    back: "$110 million × 2% = $2.2 million management fee. No incentive fee because the fund has declined in value. Total fees to AWJ Capital = $2.2 million. Investor return = ($110 million − $2.2 million − $121.4 million)/$121.4 million = –11.20%.  The beginning capital position in the second year for the investors is $130 million − $8.6 million = $121.4 million. The ending capital position at the end of the second year is $110 million − $2.2 million = $107.8 million.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:163,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "AWJ Capital is a hedge fund with $100 million of initial investment capital. It charges a 2% management fee based on year-end AUM and a 20% incentive fee. In its first year, AWJ Capital has a 30% return. Assume management fees are calculated using end-of-period valuation.5. In the third year, the fund value increases to $128 million. The fee structure is as specified in Questions 1 and 4. What are the fees earned by AWJ in the third year? What is an investor’s net return for the third year given this fee structure?",
    options: [' ', ' ', ' '],
    correctAnswer: '$128 million × 2% = $2.56 million management fee. ($128 million − $121.4 million) × 20% = $1.32 million incentive fee. The $121.4 million represents the high-water mark established at the end of Year 1. Total fees to AWJ Capital = $3.88 million. Investor return = ($128 million − $3.88 million − $107.8 million)/$107.8 million = 15.14%. The ending capital position at the end of Year 3 is $124.12 million. This amount is the new high-water mark.', // Index of correct option
    back: "$128 million × 2% = $2.56 million management fee. ($128 million − $121.4 million) × 20% = $1.32 million incentive fee. The $121.4 million represents the high-water mark established at the end of Year 1. Total fees to AWJ Capital = $3.88 million. Investor return = ($128 million − $3.88 million − $107.8 million)/$107.8 million = 15.14%. The ending capital position at the end of Year 3 is $124.12 million. This amount is the new high-water mark.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:164,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements is most accurate?",
    options: ['Government capital spending decisions are slow to plan, implement, and execute and hence are of little use for short-term economic stabilization.', 'Because indirect taxes cannot be changed quickly, they are of no use in fiscal policy.', 'Direct taxes are useful for discouraging alcohol consumption.'],
    correctAnswer: 'Government capital spending decisions are slow to plan, implement, and execute and hence are of little use for short-term economic stabilization.', // Index of correct option
    back: "C is correct. Capital spending is much slower to implement than changes in indirect taxes; and indirect taxes affect alcohol consumption more directly than direct taxes.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:165,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following is not an indirect tax?",
    options: ['Excise duty', 'Value-added tax', 'Employment taxes'],
    correctAnswer: 'Employment taxes', // Index of correct option
    back: "C is correct. Both excise duty and value-added tax (VAT) are applied to prices, whereas taxes on employment apply to labor income and hence are not indirect taxes.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:166,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following is not a tool of fiscal policy?",
    options: ['A rise in social transfer payments', 'The purchase of new equipment for the armed forces', 'An increase in deposit requirements for the buying of houses'],
    correctAnswer: 'An increase in deposit requirements for the buying of houses', // Index of correct option
    back: "C is correct. Rises in deposit requirements for house purchases are intended to reduce the demand for credit for house purchases and hence would be considered a tool of monetary policy. This is a policy used actively in several countries and is under consideration by regulators in other countries to constrain house price inflation.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:167,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which statement regarding fiscal deficits is most accurate?",
    options: ['According to the Ricardian equivalence, deficits have a multiplicative effect on consumer spending.', 'Higher government spending may lead to higher interest rates and lower private sector investing.', 'Central bank actions that grow the money supply to address deflationary conditions decrease fiscal deficits.'],
    correctAnswer: 'Higher government spending may lead to higher interest rates and lower private sector investing.', // Index of correct option
    back: "B is correct. Government borrowing may compete with private sector borrowing for investment purposes.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:168,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "The most likely argument against high national debt levels is that:",
    options: ['they create disincentives for economic activity.', 'they may finance investment in physical and human capital.', 'the debt is owed internally to fellow citizens.'],
    correctAnswer: 'they create disincentives for economic activity.', // Index of correct option
    back: "B is correct. The belief is that high levels of debt to GDP may lead to higher future tax rates, which may lead to disincentives to economic activity.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:169,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which one of the following is most likely a reason to not use fiscal deficits as an expansionary tool?",
    options: ['They may crowd out private investment.', 'They may stimulate employment when there is substantial unemployment in an economy.', 'They may facilitate tax changes to reduce distortions in an economy.'],
    correctAnswer: 'They may crowd out private investment.', // Index of correct option
    back: "A is correct. A frequent argument against raises in fiscal deficits is that the additional borrowing to fund the deficit in financial markets will displace private sector borrowing for investment (i.e., crowding out).", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:170,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Fiscal expansions will most likely have the greatest impact on aggregate output when the economy is in which of the following states?",
    options: ['Full employment', 'Near full employment', 'Considerable unemployment'],
    correctAnswer: 'Considerable unemployment', // Index of correct option
    back: "C is correct. When an economy is close to full employment, a fiscal expansion raising aggregate demand can have little impact on output because there are few spare unused resources (e.g., labor or idle factories); instead, there will be upward pressure on prices (i.e., inflation). The greatest impact on aggregate output will occur when there is considerable unemployment.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:171,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following is not associated with an expansionary fiscal policy?",
    options: ['Cuts in personal income taxes', 'Rise in capital gains taxes', 'New capital spending by the government on road building'],
    correctAnswer: 'Rise in capital gains taxes', // Index of correct option
    back: "A is correct. A rise in capital gains taxes reduces income available for spending and hence reduces aggregate demand, other things being equal. Cutting income tax raises disposable income, while new road building raises employment and incomes; in both cases, aggregate demand rises and hence policy is expansionary.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:172,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A “pay-as-you-go” rule, which requires that any tax cut or increase in entitlement spending be offset by an increase in other taxes or reduction in other entitlement spending, is an example of which fiscal policy stance?",
    options: ['Expansionary', 'Contractionary', 'Neutral'],
    correctAnswer: 'Neutral', // Index of correct option
    back: "A is correct. A “pay-as-you-go” rule is a neutral policy because any increases in spending or reductions in revenues would be offset. Accordingly, there would be no net impact on the budget deficit/surplus.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:173,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following best represents a contractionary fiscal policy?",
    options: ['Public spending on a high-speed railway', 'Freeze in discretionary government spending', 'Temporary suspension of payroll taxes'],
    correctAnswer: 'Freeze in discretionary government spending', // Index of correct option
    back: "C is correct. A freeze in discretionary government spending is an example of a contractionary fiscal policy.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },


  {
    id:174,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "The least likely goal of a government’s fiscal policy is to:",
    options: ['redistribute income and wealth.', 'influence aggregate national output.', 'ensure the stability of the purchasing power of its currency.'],
    correctAnswer: 'ensure the stability of the purchasing power of its currency.', // Index of correct option
    back: "C is correct. Ensuring stable purchasing power is a goal of monetary rather than fiscal policy. Fiscal policy involves the use of government spending and tax revenue to affect the overall level of aggregate demand in an economy and hence the level of economic activity.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:175,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements best describes fiscal policy? Fiscal policy:",
    options: ['involves the use of government spending and taxation to influence economy activity.', 'is the attempt by governments to balance their budgets from one year to the next.', 'is used by governments to redistribute wealth and incomes.'],
    correctAnswer: 'involves the use of government spending and taxation to influence economy activity.', // Index of correct option
    back: "C is correct. Note that governments may wish to use fiscal policy to redistribute income and balance their budgets, but the overriding goal of fiscal policy is usually to influence a broader range of economic activity.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:176,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements best describes monetary policy? Monetary policy:",
    options: ['involves the setting of medium-term targets for broad money aggregates.', 'seeks to influence the macroeconomy by influencing the quantity of money and credit in the economy.', 'involves the manipulation by a central bank of the government’s budget deficit.'],
    correctAnswer: 'seeks to influence the macroeconomy by influencing the quantity of money and credit in the economy.', // Index of correct option
    back: "C is correct, as monetary policy involves central bank activities directed toward influencing the quantity of money and credit. Choice A is incorrect because, although the setting of targets for monetary aggregates is a possible tool of monetary policy, monetary policy itself is concerned with influencing the overall, or macro, economy.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:177,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "In the morning business news, a financial analyst, Kevin Durbin, learned that average hourly earnings had increased last month. The most appropriate action for Durbin is to:",
    options: ['examine other leading indicators to see any confirmation of a possible turning point for the economy.', 'use the news in his research report as a confirmation for his belief that the economy has recovered from a recession.', 'call his clients to inform them of a good trading opportunity today.'],
    correctAnswer: 'examine other leading indicators to see any confirmation of a possible turning point for the economy.', // Index of correct option
    back: "B is correct. Financial analysts need to synthesize the information from various indicators in order to gather a reliable reading of the economic trends.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:178,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A diffusion index:",
    options: ['is roughly analogous to the indexes used to measure industrial production.', 'measures growth.', 'reflects the consensus change in economic indicators.'],
    correctAnswer: 'reflects the consensus change in economic indicators.', // Index of correct option
    back: "B is correct. The diffusion indexes are constructed to reflect the common trends embedded in the movements of all the indicators included in such an index.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:179,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Leading, lagging, and coincident indicators are:",
    options: ['based on historical cyclical observations.', 'based on Keynesian or Monetarist theory.', 'the same worldwide.'],
    correctAnswer: 'based on historical cyclical observations.', // Index of correct option
    back: "B is correct. The recognition of economic indicators is based on empirical observations for an economy.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:180,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "The reason analysts follow developments in the availability of credit is that:",
    options: ['credit cycles are of same length and depth as business cycles.', 'loose private sector credit may contribute to the extent of asset price and real estate bubbles and subsequent crises.', 'loose credit helps reduce the extent of asset price and real estate bubbles.'],
    correctAnswer: 'loose private sector credit may contribute to the extent of asset price and real estate bubbles and subsequent crises.', // Index of correct option
    back: "A is correct. Studies have shown that loose credit conditions contribute to the extent of asset price and real estate bubbles that tend to be followed by crises.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:181,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "With which sector of the economy would analysts most commonly associate credit cycles?",
    options: ['Construction and purchases of property', 'Exports', 'Food retail'],
    correctAnswer: 'Construction and purchases of property', // Index of correct option
    back: "B is correct. Credit cycles are associated with availability of credit, which is important in the financing of construction and the purchase of property.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:182,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Describe the relationship between the spot and forward price for an underlying asset if the risk-free rate is negative.",
    options: [' ', ' ', ' '],
    correctAnswer: 'The relationship between the spot and forward rate for an asset with no additional costs or benefits of ownership other than the opportunity cost (risk-free rate) is equal to F0(T) = S0(1 + r)T. In a case where r < 0, (1 + r)T < 1 and therefore the forward price, F0(T), is below the spot price, S0, if the risk-free rate is negative.', // Index of correct option
    back: "The relationship between the spot and forward rate for an asset with no additional costs or benefits of ownership other than the opportunity cost (risk-free rate) is equal to F0(T) = S0(1 + r)T. In a case where r < 0, (1 + r)T < 1 and therefore the forward price, F0(T), is below the spot price, S0, if the risk-free rate is negative.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:183,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Calculate the arbitrage profit if a spot asset with no additional costs or benefits trades at a spot price of 100, the three-month forward price for the underlying asset is 102, and the risk-free rate is 5%.",
    options: [' ', ' ', ' '],
    correctAnswer: 'The forward price, F0(T) = S0(1 + r)T, at which no-arbitrage opportunities would exist is 101.23 (= 100(1.05)0.25). With an observed forward price of 102, the arbitrage opportunity would be to sell the forward contract and buy the underlying, borrowing at the risk-free rate to fund the purchase. The arbitrage profit is the difference between the observed forward price and the no-arbitrage forward price of 0.77 (= 102 – 101.23).', // Index of correct option
    back: "The forward price, F0(T) = S0(1 + r)T, at which no-arbitrage opportunities would exist is 101.23 (= 100(1.05)0.25). With an observed forward price of 102, the arbitrage opportunity would be to sell the forward contract and buy the underlying, borrowing at the risk-free rate to fund the purchase. The arbitrage profit is the difference between the observed forward price and the no-arbitrage forward price of 0.77 (= 102 – 101.23).", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:184,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Formulate a replication strategy for a three-month short forward commitment for 1,000 shares of a non-dividend-paying stock.",
    options: [' ', ' ', ' '],
    correctAnswer: 'The replication strategy for a three-month short forward commitment on a non-dividend-paying stock involves the short sale of 1,000 shares of stock at t = 0 and investment of proceeds at the risk-free rate, r. At time t = T, the short sale is covered at ST, and under the no-arbitrage condition of F0(T) = S0(1 + r)T, the return is equal to F0(T) – ST for both the short forward and the replication strategy.', // Index of correct option
    back: "The replication strategy for a three-month short forward commitment on a non-dividend-paying stock involves the short sale of 1,000 shares of stock at t = 0 and investment of proceeds at the risk-free rate, r. At time t = T, the short sale is covered at ST, and under the no-arbitrage condition of F0(T) = S0(1 + r)T, the return is equal to F0(T) – ST for both the short forward and the replication strategy.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:185,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Determine the correct answers to fill in the blanks: If the law of one price does not hold, a(n) _________ asset trades at the same time at _________ prices in different places.",
    options: [' ', ' ', ' '],
    correctAnswer: 'If the law of one price does not hold, a(n) identical asset trades at the same time at different prices in different places.', // Index of correct option
    back: "If the law of one price does not hold, a(n) identical asset trades at the same time at different prices in different places.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:186,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements best defines a convenience yield?",
    options: ['Convenience yield reflects the preference that market participants exhibit for buying forward contracts to avoid having to pay cash up front.', 'Convenience yield reflects the preference that market participants exhibit for buying in the spot market to avoid having to pay for storage.', 'Convenience yield reflects the preference that market participants exhibit for buying in the spot market for non-cash reasons, including low inventories in the underlying cash market.'],
    correctAnswer: 'Convenience yield reflects the preference that market participants exhibit for buying in the spot market for non-cash reasons, including low inventories in the underlying cash market.', // Index of correct option
    back: "C is correct. The convenience yield is a non-cash benefit associated with owning an underlying physical commodity that arises under certain economic conditions, including low inventories of the underlying. A is incorrect because the statement suggests convenience yield is a cost of owning the underlying. B is incorrect because the statement is contradictory in that it states that convenience yield causes market participants to prefer spot markets but incorrectly attributes this to a cost of owning the underlying.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:187,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements correctly describes the relationship between a forward commitment price compared to the underlying spot price when the benefits of owning the underlying are greater than the costs of owning the underlying (including the opportunity interest costs)?",
    options: ['Forward commitment price = spot price.', 'Forward commitment price > spot price.', 'Forward commitment price < spot price.'],
    correctAnswer: 'Forward commitment price < spot price.', // Index of correct option
    back: "B is correct. Greater benefits associated with the underlying will be associated with a higher spot price relative to the forward commitment price, and if these benefits are greater than the costs of owning the underlying, then the spot price will be greater than the forward commitment price. A is incorrect because this inequality would be true in the case of the costs exceeding the benefits. C is incorrect because an equality between the two prices describes the rare circumstance in which costs and benefits are exactly equal.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:188,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "One disadvantage of the Herfindahl–Hirschman index is that the index:",
    options: ['is difficult to compute.', 'fails to reflect the effect of mergers in the industry', 'fails to reflect low barriers to entry.'],
    correctAnswer: 'fails to reflect low barriers to entry.', // Index of correct option
    back: "B is correct. The Herfindahl–Hirschman index does not reflect low barriers to entry that may restrict the market power of companies currently in the market.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:189,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "The characteristic business cycle patterns of trough, expansion, peak, and contraction are:",
    options: ['recurrent', 'of similar duration.', 'periodic.'],
    correctAnswer: 'recurrent', // Index of correct option
    back: "B is correct. The stages of the business cycle occur repeatedly over time.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:190,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "During the contraction phase of a business cycle, it is most likely that:",
    options: [' inflation indicators are stable.', 'aggregate economic activity relative to potential output is decreasing.', 'investor preference for government securities declines.'],
    correctAnswer: 'aggregate economic activity relative to potential output is decreasing.', // Index of correct option
    back: "B is correct. The net trend during contraction is negative.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:191,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which factor is considered a macro risk affecting all investments?",
    options: ['Industry sector trends', ' Inflation', 'Company-specific performance'],
    correctAnswer: ' Inflation', // Index of correct option
    back: "The correct answer is A: Inflation is a macro risk that impacts the entire economy and financial markets. It affects the performance of all investments by influencing real returns and purchasing power. Alternative B is incorrect: Industry sector trends represent unsystematic risks specific to particular industry sectors, not macro risks that affect the entire market. While sector trends can influence multiple companies within the same sector, their impact is not as widespread as macro risks including inflation, which affects all the financial markets. Alternative C is incorrect: Company-specific performance is considered a micro or unsystematic risk, affecting only the individual company’s stock or securities and not the entire market or economy.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:192,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Does the variability of annual returns relate to investment risk?",
    options: ['No, there is no relationship.', 'Yes, greater variability indicates lower risk.', 'Yes, greater variability indicates higher risk.'],
    correctAnswer: 'Yes, greater variability indicates higher risk.', // Index of correct option
    back: "The correct answer is C: The range of annual returns is a measure of variability and volatility. A wider range in annual returns signifies greater fluctuations in value, implying higher risk and the possibility of greater rewards or losses. Alternative A is incorrect: There is a relationship between annual returns and investment risk. Alternative B is incorrect: A greater variability does not indicate lower risk, it indicates the opposite.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:193,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "For international bond investments, foreign exchange rates:",
    options: ['have no impact on the bond’s returns.', 'determine the bond’s coupon rate.', 'affect the investor’s home currency return.'],
    correctAnswer: 'affect the investor’s home currency return.', // Index of correct option
    back: "The correct answer is C: Changes in exchange rates influence the realized returns of international investments when converting back to the investor’s home currency. As the relative value of the two currencies changes, the return the investor earns is also impacted by these changes. As the domestic currency depreciates against the foreign currency, the returns increase, and vice versa. Alternative A is incorrect: The bond’s coupon rate is predetermined and not directly affected by foreign exchange rates. Alternative B is incorrect: Foreign exchange rates can have a significant impact on the returns of international investments.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:194,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which type of return do investors most commonly receive when investing in debt instruments?",
    options: ['Venture capital appreciation', 'Price distribution', 'Fixed capital distribution'],
    correctAnswer: 'Fixed capital distribution', // Index of correct option
    back: "The correct response is B: Debt instruments typically provide returns in the form of fixed capital distributions, such as regular interest payments, over the investment period. Alternative A is incorrect: While price appreciation can occur, most returns from debt instruments come from fixed interest payments. Alternative C is incorrect: Variable capital distributions are more commonly associated with equity and certain types of debt with variable coupon rates.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:195,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Based on historical data, which of the following assets has typically had the lowest average annual returns over time?",
    options: ['US equities', 'US corporate bonds', 'US government bonds'],
    correctAnswer: 'US government bonds', // Index of correct option
    back: "The correct response is C: Historically, bonds have yielded lower average returns than equities. Corporate bonds tend to generate higher returns than government bonds. Government bonds, because of their relatively higher perceived safety, tend to generate the lowest annual returns. Answer A is incorrect: Historically, equities have yielded more than both corporate and government bonds. Answer B is incorrect: Historically, corporate bonds have yielded more than government bonds, but less than equities.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:196,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Identify the three primary return drivers of investing in timberland.",
    options: [' ', ' ', ' '],
    correctAnswer: 'The three primary return drivers of investing in timberland are (1) the biological growth of the timber to be harvested in the future, (2) the price of lumber, and (3) changes in the price of the land.', // Index of correct option
    back: "The three primary return drivers of investing in timberland are (1) the biological growth of the timber to be harvested in the future, (2) the price of lumber, and (3) changes in the price of the land.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:197,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following describes a non-cash benefit of holding a physical commodity rather than a derivative contract on the same commodity?",
    options: ['Storage', 'Interest', 'Convenience yield'],
    correctAnswer: 'Convenience yield', // Index of correct option
    back: "B is correct. In market environments in which physical inventories of a commodity become low, investors in that commodity will prefer to hold the physical asset rather than a derivative contract with the asset as an underlying. The premium on the spot price resulting from this preference is called the convenience yield. A and C are both incorrect because interest and storage reflect costs associated with owning the physical commodity.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:198,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which type of investor is likely to prefer investing in commodities using exchange-traded products?",
    options: ['Those seeking to gain access to dynamic commodity trading strategies', 'Those seeking simplified trading through a brokerage account', 'Those seeking expertise in a specific commodity sector'],
    correctAnswer: 'Those seeking simplified trading through a brokerage account', // Index of correct option
    back: "A is correct. Exchange-traded products allow investors to gain commodity exposure through a simple exchange-traded instrument that can be accessed via a brokerage account. B is incorrect because it describes investors who choose to use commodity trading advisors. C is incorrect because this type of investor will choose a specialized commodity fund for its expertise.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:199,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following natural resource investments is least likely to use the real estate investment trust (REIT) ownership structure?",
    options: ['Farmland', 'Raw land', 'Timberland'],
    correctAnswer: 'Raw land', // Index of correct option
    back: "B is correct. Raw land is typically acquired through direct ownership or a partnership structure. Also, raw land has no inherent income stream and returns accrue purely from price appreciation, making the income pass-through REIT structure less relevant. Both A and C are incorrect because both farmland and timberland investments are included in REIT structures, as well as other ownership forms.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:200,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following asset characteristics is shared by both farmland and real estate investments?",
    options: ['Both are illiquid investments.', 'Both are liquid investments.', 'Physical improvements are a primary focus of the investment value for both.'],
    correctAnswer: 'Both are illiquid investments.', // Index of correct option
    back: "B is correct. Farmland and real estate share a feature of illiquidity: It is costly to find a buyer when sale of the investment is desired. A is incorrect given that both are illiquid investments. C is incorrect because physical improvements are a focus of value only for real estate investments, not for farmland investments.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:201,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A share repurchase differs from cash dividend payments because:",
    options: ['repurchases may provide signals to the market about an issuer’s perception of share value, while dividends do not.', 'repurchases are not direct cash distributions to shareholders, unlike cash dividends.', 'repurchases decrease shareholder proportional ownership stakes while dividends do not.'],
    correctAnswer: 'repurchases may provide signals to the market about an issuer’s perception of share value, while dividends do not.', // Index of correct option
    back: "Choice C is correct. When an issuer repurchases its stock, investors may consider this to be a signal that management believes its stock is undervalued. Cash dividends provide no signal about the stock’s value (although an increase may signal management’s expectation of higher future earnings, and this signal requires more than simply the payment of dividends). Choice A is incorrect because the repurchase increases the proportional ownership of all shareholders who do not participate in the stock repurchase. Only shareholders who choose to sell might reduce their proportional ownership. Choice B is incorrect because repurchases are a cash distribution to shareholders. The difference is that only selling shareholders receive the distribution from repurchases.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:202,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "On which one of the following dates would a company’s stock price be expected to decline, holding all else equal?",
    options: ['Dividend payment date', 'Ex-dividend date', 'Dividend declaration date'],
    correctAnswer: 'Ex-dividend date', // Index of correct option
    back: "Choice B is correct. On the ex-dividend date, the stock no longer provides the owner with the right to the upcoming dividend payment. As a result, the stock price declines on this date by approximately the amount of the cash dividend, assuming no other causes for the stock to move. Choice A is incorrect because the declaration date usually precedes the ex-dividend date by a few months. Choice C is incorrect because the payment date usually follows the ex-dividend date by about two weeks.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:203,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Identify the most accurate effect of a reverse stock split on a company’s stock.",
    options: ['A reverse stock split is often used by a company that has successfully restructured its operations.', 'A reverse stock split increases a company’s stock price per share.', 'A reverse stock split increases the number of shares outstanding.'],
    correctAnswer: 'A reverse stock split increases a company’s stock price per share.', // Index of correct option
    back: "Choice C is correct. A reverse stock split reduces the number of shares outstanding while increasing the stock price per share such that the market value of the company’s equity does not change. Each shareholder maintains the same proportional ownership following the reverse split. Choice A is incorrect because the number of shares outstanding increases in a stock split, not a reverse split. Choice B is incorrect because a reverse stock split is more likely with a company that is initiating a restructuring rather than with one that has just completed a successful restructuring.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:204,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following is the most likely example of a tool of fiscal policy?",
    options: ['Public financing of a power plant', 'Regulation of the payment system', 'Central bank’s purchase of government bonds'],
    correctAnswer: 'Public financing of a power plant', // Index of correct option
    back: "A is correct. Public financing of a power plant could be described as a fiscal policy tool to stimulate investment.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:205,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements is least accurate?",
    options: ['Economic models always offer an unambiguous guide to the future path of the economy.', 'The economic data available to policy makers have a considerable time lag.', 'Surprise changes in exogenous economic variables make it difficult to use fiscal policy as a stabilization tool.'],
    correctAnswer: 'Economic models always offer an unambiguous guide to the future path of the economy.', // Index of correct option
    back: "B is correct. Economic forecasts from models will always have an element of uncertainty attached to them and thus are not unambiguous or precise in their prescriptions. Once a fiscal policy decision has been made and implemented, unforeseen changes in other variables may affect the economy in ways that would lead to changes in the fiscal policy if we had perfect foresight. Note that it is true that official economic data may be available with substantial time lags, making fiscal judgments more difficult.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },


   {
    id:206,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements is least accurate?",
    options: ['In the context of implementing fiscal policy, the recognition lag is often referred to as “driving while looking in the rearview mirror.”', 'Discretionary fiscal changes are aimed at stabilizing an economy.', 'Automatic fiscal stabilizers include new plans for additional road building by the government.'],
    correctAnswer: 'Automatic fiscal stabilizers include new plans for additional road building by the government.', // Index of correct option
    back: "B is correct. New plans for road building are discretionary and not automatic.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:207,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements regarding a fiscal stimulus is most accurate?",
    options: ['Different statistical models will predict different impacts for a fiscal stimulus.', 'Accommodative monetary policy reduces the impact of a fiscal stimulus.', 'It is always possible to precisely predict the impact of a fiscal stimulus on employment.'],
    correctAnswer: 'Different statistical models will predict different impacts for a fiscal stimulus.', // Index of correct option
    back: "B is correct. Different models embrace differing views on how the economy works, including differing views on the impact of fiscal stimuli.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:208,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements is most accurate?",
    options: ['An increase in the budget deficit is usually expansionary.', 'An increase in government spending is always expansionary.', 'The structural deficit is always larger than the deficit below full employment.'],
    correctAnswer: 'An increase in the budget deficit is usually expansionary.', // Index of correct option
    back: "A is correct. Note that increases in government spending may be accompanied by even bigger rises in tax receipts and hence may not be expansionary.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:210,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which one of the following statements about regular cash dividends is most correct?",
    options: ['A company is legally required to pay a regular cash dividend to shareholders if the company is profitable.', 'A company with significant growth potential is likely to pay a large portion of its earnings as regular cash dividends.', 'A company’s management team and its board of directors make discretionary choices about regular cash dividend payments.'],
    correctAnswer: 'A company’s management team and its board of directors make discretionary choices about regular cash dividend payments.', // Index of correct option
    back: "Choice C is correct. Regular cash dividend payments reflect discretionary decision making by a company’s management team and board as to whether regular cash dividend payments are an appropriate use of corporate cash. Choice A is incorrect because cash dividend payments to shareholders are not a legal obligation regardless of a company’s profitability. Choice B is incorrect because a company with significant growth potential is likely to reinvest more of its profits, leaving a smaller portion for potential cash dividend payments to shareholders.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:211,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Investors may prefer a company to repurchase shares instead of paying a cash dividend of similar size if:",
    options: ['the company has relatively little variation in investment opportunities.', 'repurchasing shares reduces the company’s shares outstanding.', 'tax rates on capital gains income are lower than those on dividend income.'],
    correctAnswer: 'tax rates on capital gains income are lower than those on dividend income.', // Index of correct option
    back: "Choice A is correct. Investors facing higher tax rates on dividend income may prefer to receive cash distributions by selling shares and paying taxes at lower capital gains tax rates. Choice B is incorrect because a company automatically reduces shares outstanding by repurchasing shares, which should have no effect on whether investors would prefer repurchases over dividends. Choice C is incorrect because a company with little variation in investment opportunities does not require the greater flexibility associated with repurchases versus cash dividends.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:212,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Calculate the coupon payment on a 2.5% coupon bond with GBP100,000 par value and a semiannual payment frequency.",
    options: [' ', ' ', ' '],
    correctAnswer: 'The correct answer is GBP1,250. The annual coupon on a bond is calculated by multiplying the coupon rate and the par value. For this bond, the coupon rate of 2.5% and par value of GBP100,000 results in a GBP2,500 annual coupon. However, since the payment frequency is semiannual (twice a year), each coupon payment is GBP1,250.', // Index of correct option
    back: "The correct answer is GBP1,250. The annual coupon on a bond is calculated by multiplying the coupon rate and the par value. For this bond, the coupon rate of 2.5% and par value of GBP100,000 results in a GBP2,500 annual coupon. However, since the payment frequency is semiannual (twice a year), each coupon payment is GBP1,250.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:213,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "An investor that is more sensitive to an issuer’s credit risk than to reinvesting risk would most likely invest in a:",
    options: ['fully amortizing bond.', 'bullet bond.', 'partially amortizing bond.'],
    correctAnswer: 'fully amortizing bond.', // Index of correct option
    back: "Investors receive higher near-term cash flows on amortizing debt versus bullet bonds and face lower credit risk because the borrower’s liability is reduced over time. However, investors also face the risk of reinvesting the higher near-term cash flows at prevailing market interest rates, which can fluctuate. This effect is larger for fully amortizing bonds versus partially amortizing bonds.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:214,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A common problem with hedge fund indexes is the upward bias due to:",
    options: ['both backfill and survivorship bias.', 'survivorship bias only.', 'backfill bias only.'],
    correctAnswer: 'both backfill and survivorship bias.', // Index of correct option
    back: "C is correct. Both backfill bias and survivorship bias are common in hedge fund indexes.Survivorship bias refers to the selection bias in the index due to the exclusion of failed funds from a given benchmark. It leads to overly optimistic return expectations. Backfill bias refers to hedge funds including only the most successful funds in an index a few years after inception. The subsequent inclusion or “backfilling” of prior performance data on a selective basis serves to increase average reported returns. Both of these biases result in an upward bias in hedge fund indexes because they may reflect not actual average hedge fund performance but, rather, only the returns of those funds that initially performed best and/or have not failed.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:215,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "An agricultural firm operating in a perfectly competitive market supplies wheat to manufacturers of consumer food products and animal feeds. If the firm were able to expand its production and unit sales by 10%, the most likely result would be:",
    options: ['a less than 10% increase in total revenue.', 'a 10% increase in average revenue.', 'a 10% increase in total revenue.'],
    correctAnswer: 'a 10% increase in total revenue.', // Index of correct option
    back: "In a perfectly competitive market, an increase in supply by a single firm will not affect price. Therefore, an increase in units sold by the firm will be matched proportionately by an increase in revenue.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:216,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "The marginal revenue per unit sold for a firm doing business under conditions of perfect competition will most likely be:",
    options: ['less than average revenue.', 'equal to average revenue.', 'greater than average revenue.'],
    correctAnswer: 'equal to average revenue.', // Index of correct option
    back: "A is correct. Under perfect competition, a firm is a price taker at any quantity supplied to the market, and AR = MR = Price.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:217,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: " A profit maximum is least likely to occur when:",
    options: ['average total cost is minimized.', 'marginal revenue is equal to marginal cost.', 'the difference between total revenue and total cost is maximized.'],
    correctAnswer: 'average total cost is minimized.', // Index of correct option
    back: "The quantity at which average total cost is minimized does not necessarily correspond to a profit maximum.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:218,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which policy alternative is most likely to be effective for growing both the public and private sectors?",
    options: ['Easy fiscal/easy monetary policy', 'Easy fiscal/tight monetary policy', 'Tight fiscal/tight monetary policy'],
    correctAnswer: 'Easy fiscal/easy monetary policy', // Index of correct option
    back: "A is correct. If both fiscal and monetary policies are “easy,” then the joint impact will be highly expansionary, leading to a rise in aggregate demand, low interest rates, and growing private and public sectors.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:219,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Given an independent central bank, monetary policy actions are more likely than fiscal policy actions to be:",
    options: ['effective when combating a deflationary economy.', 'implementable quickly.', 'effective when a specific group is targeted.'],
    correctAnswer: 'implementable quickly.', // Index of correct option
    back: "A is correct. Monetary actions may face fewer delays to taking action than fiscal policy, especially when the central bank is independent.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:220,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following has the greatest impact on aggregate demand according to an IMF study? 1 percent of GDP stimulus in:",
    options: ['government spending', 'rise in transfer benefits', '"cut in labor income tax across all income levels'],
    correctAnswer: 'government spending', // Index of correct option
    back: "A is correct. The study clearly showed that direct spending by the government leads to a larger impact on GDP than changes in taxes or benefits.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:221,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "If fiscal policy is easy and monetary policy tight, then:",
    options: ['interest rates would tend to fall, reinforcing the fiscal policy stance.', 'the government sector would tend to expand as a proportion of total GDP.', 'the government sector would tend to shrink as a proportion of total GDP.'],
    correctAnswer: 'the government sector would tend to expand as a proportion of total GDP.', // Index of correct option
    back: "C is correct. With a tight monetary policy, real interest rates should rise and reduce private sector activity, which could be at least partially offset by an expansion in government activity via the loosening of fiscal policy. The net effect, however, would be an expansion in the size of the public sector relative to the private sector.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:222,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "In a world in which Ricardian equivalence holds, governments would most likely prefer to use monetary rather than fiscal policy because under Ricardian equivalence:",
    options: ['real interest rates have a more powerful effect on the real economy.', 'the transmission mechanism of monetary policy is better understood.', 'the future impact of fiscal policy changes are fully discounted by economic agents.'],
    correctAnswer: 'the future impact of fiscal policy changes are fully discounted by economic agents.', // Index of correct option
    back: "C is correct. If Ricardian equivalence holds, then economic agents anticipate that the consequence of any current tax cut will be future tax rises, which leads them to increase their saving in anticipation of this so that the tax cut has little effect on consumption and investment decisions. Governments would be forced to use monetary policy to affect the real economy on the assumption that money neutrality did not hold in the short term.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:223,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "In theory, setting the policy rate equal to the neutral interest rate should promote:",
    options: ['greater employment.', 'balanced budgets.', 'stable inflation.'],
    correctAnswer: 'stable inflation.', // Index of correct option
    back: "A is correct. The neutral rate of interest is that rate of interest that neither stimulates nor slows down the underlying economy. The neutral rate should be consistent with stable long-run inflation.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:224,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements best describes a fundamental limitation of monetary policy? Monetary policy is limited because central bankers:",
    options: ['cannot control the inflation rate perfectly.', 'are appointed by politicians and are therefore never truly independent.', 'cannot control the amount of money that economic agents put in banks, nor the willingness of banks to make loans.'],
    correctAnswer: 'cannot control the amount of money that economic agents put in banks, nor the willingness of banks to make loans.', // Index of correct option
    back: "C is correct. Central bankers do not control the decisions of individuals and banks that can influence the money creation process.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:225,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "An increase in a central bank’s policy rate might be expected to reduce inflationary pressures by:",
    options: ['driving up asset prices leading to an increase in personal sector wealth.', '"reducing the foreign exchange value of the currency.', 'reducing consumer demand.'],
    correctAnswer: 'reducing consumer demand.', // Index of correct option
    back: "A is correct. If an increase in the central bank’s policy rate is successfully transmitted through the money markets to other parts of the financial sector, consumer demand might decline as the rate of interest on mortgages and other credit rises. This decline in consumer demand should, all other things being equal and among other affects, lead to a reduction in upward pressure on consumer prices.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:226,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "If an economy’s trend GDP growth rate is 3 percent and its central bank has a 2 percent inflation target, which policy rate is most consistent with an expansionary monetary policy?",
    options: ['5 percent', '4 percent', '6 percent'],
    correctAnswer: '4 percent', // Index of correct option
    back: "A is correct. The neutral rate of interest, which in this example is 5 percent, is considered to be that rate of interest that neither spurs on nor slows down the underlying economy. As such, when policy rates are above the neutral rate, monetary policy is contractionary; when they are below the neutral rate, monetary policy is expansionary. It has two components: the real trend rate of growth of the underlying economy (in this example, 3 percent) and long-run expected inflation (in this example, 2 percent).", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:227,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A country that maintains a target exchange rate is most likely to have which outcome when its inflation rate rises above the level of the inflation rate in the target country?",
    options: ['Increase in its foreign currency reserves', 'Increase in the domestic money supply', 'Increase in short-term interest rates'],
    correctAnswer: 'Increase in short-term interest rates', // Index of correct option
    back: "A is correct. Interest rates are expected to rise to protect the exchange rate target.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:228,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following is least likely to be an impediment to the successful implementation of monetary policy in developing economies?",
    options: ['Rapid financial innovation', 'Fiscal deficits', 'Absence of a liquid government bond market'],
    correctAnswer: 'Fiscal deficits', // Index of correct option
    back: "A is correct. Note that the absence of a liquid government bond market through which a central bank can enact open market operations and/or repo transactions will inhibit the implementation of monetary policy—as would rapid financial innovation because such innovation can change the relationship between money and economic activity. In contrast, fiscal deficits are not normally an impediment to the implementation of monetary policy, although they could be if they were perceived to be unsustainable.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:229,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "With regard to monetary policy, what is the expected benefit of adopting an exchange rate target?",
    options: ['Freedom to pursue redistributive fiscal policy', 'Freedom to set interest rates according to domestic conditions', 'Ability to “import” the inflation experience of the economy whose currency is being targeted'],
    correctAnswer: 'Ability to “import” the inflation experience of the economy whose currency is being targeted', // Index of correct option
    back: "C is correct. Note that interest rates have to be set to achieve this target and are therefore subordinate to the exchange rate target and partially dependent on economic conditions in the foreign economy.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:230,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "When the central bank chooses to target a specific value for its exchange rate:",
    options: ['it must also target domestic inflation.', 'it must also set targets for broad money growth.', 'conditions in the domestic economy must adapt to accommodate this target.'],
    correctAnswer: 'conditions in the domestic economy must adapt to accommodate this target.', // Index of correct option
    back: "C is correct. The adoption of an exchange rate target requires that the central bank set interest rates to achieve this target. If the target comes under pressure, domestic interest rates may have to rise, regardless of domestic conditions. It may have a “target” level of inflation in mind as well as “targets” for broad money growth, but as long as it targets the exchange rate, domestic inflation and broad money trends must simply be allowed to evolve.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:231,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A central bank that decides the desired levels of interest rates and inflation and the horizon over which the inflation objective is to be achieved is most accurately described as being:",
    options: ['target independent but not operationally independent.', 'target independent and operationally independent.', 'operationally independent but not target independent.'],
    correctAnswer: 'target independent and operationally independent.', // Index of correct option
    back: "A is correct. The central bank described is target independent because it set its own targets (e.g., the target inflation rate) and operationally independent because it decides how to achieve its targets (e.g., the time horizon).", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:232,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "The degree of credibility that a central bank is afforded by economic agents is important because:",
    options: ['they set targets that can become self-fulfilling prophecies.', 'they are the lender of last resort.', 'they are the monopolistic suppliers of the currency.'],
    correctAnswer: 'they set targets that can become self-fulfilling prophecies.', // Index of correct option
    back: "B is correct. If a central bank operates within an inflation-targeting regime and if economic agents believe that it will achieve its target, this expectation will become embedded into wage negotiations, for example, and become a self-fulfilling prophecy. Also, banks need to be confident that the central bank will lend them money when all other sources are closed to them; otherwise, they might curtail their lending drastically, leading to a commensurate reduction in money and economic activity.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:233,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "The reason some inflation-targeting banks may target low inflation and not zero percent inflation is best described by which of the following statements?",
    options: ['It is very difficult to eliminate all inflation from a modern economy.', 'Targeting zero percent inflation runs a higher risk of a deflationary outcome.', 'Some inflation is viewed as being good for an economy.'],
    correctAnswer: 'Targeting zero percent inflation runs a higher risk of a deflationary outcome.', // Index of correct option
    back: "C is correct. Inflation targeting is art, not science. Sometimes inflation will be above target and sometimes below. Were central banks to target zero percent, then inflation would almost certainly be negative on some occasions. If a deflationary mindset then sets in among economic agents, it might be difficult for the central bank to respond to this because they cannot cut interest rates much below zero.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:234,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which is the most accurate statement regarding central banks and monetary policy?",
    options: ['Commercial and interbank interest rates move inversely to official interest rates.', 'Monetary policies work through the economy via four independent channels.', 'Central bank activities are typically intended to maintain price stability.'],
    correctAnswer: 'Central bank activities are typically intended to maintain price stability.', // Index of correct option
    back: "A is correct. Central bank activities are typically intended to maintain price stability. B is not correct because the transmission channels of monetary policy are not independent.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:235,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Monetary policy is least likely to include:",
    options: ['setting an inflation rate target.', 'enacting a transfer payment program.', 'changing an official interest rate.'],
    correctAnswer: 'enacting a transfer payment program.', // Index of correct option
    back: "C is correct. Transfer payment programs represent fiscal, not monetary policy.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:236,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following does a central bank seek to influence directly via the setting of its official interest rate?",
    options: ['Inflation expectations', 'Domestic inflation', 'Import prices'],
    correctAnswer: 'Inflation expectations', // Index of correct option
    back: "C is correct. By setting its official interest rate, a central bank could expect to have a direct influence on inflation expectations—as well as on other market interest rates, asset prices, and the exchange rate (where this is freely floating). If it can influence these factors, it might ultimately hope to influence import prices (via changes in the exchange rate) and also domestically generated inflation (via its impact on domestic or external demand). The problem is that the workings of the transmission mechanism—from the official interest rate to inflation—are complex and can change over time.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:237,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following variables are most likely to be affected by a change in a central bank’s policy rate?",
    options: ['Both asset prices and expectations about future interest rates', 'Expectations about future interest rates only', 'Asset prices only'],
    correctAnswer: 'Both asset prices and expectations about future interest rates', // Index of correct option
    back: "C is correct. The price of equities, for example, might be affected by the expectation of future policy interest rate changes. In other words, a rate change may be taken as a signal of the future stance of monetary policy—contractionary or expansionary.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:238,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which role is a central bank least likely to assume?",
    options: ['Supplier of the currency', 'Sole supervisor of banks', 'Lender of last resort'],
    correctAnswer: 'Sole supervisor of banks', // Index of correct option
    back: "C is correct. The supervision of banks is not a role that all central banks assume. When it is a central bank’s role, responsibility may be shared with one or more entities.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:239,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following best describes the overarching, long-run objective of most central banks?",
    options: ['Price stability', 'Fast economic growth', 'Current account surplus'],
    correctAnswer: 'Price stability', // Index of correct option
    back: "A is correct. Central banks normally have a variety of objectives, but the overriding one is nearly always price stability.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:240,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A central bank is normally not the:",
    options: ['body that sets tax rates on interest on savings.', 'banker to the government and banks.', 'lender of last resort.'],
    correctAnswer: 'body that sets tax rates on interest on savings.', // Index of correct option
    back: "C is correct. A central bank is normally the lender of last resort and the banker to the banks and government, but the determination of all tax rates is normally the preserve of the government and is a fiscal policy issue.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:241,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "True or false: Bond price quotes on such platforms as Bloomberg often represent the price at which the most recent trade for that bond was made.",
    options: ['True.', 'False.', ' '],
    correctAnswer: 'False.', // Index of correct option
    back: "False. Most bonds are infrequently traded, so price quotes on such platforms as Bloomberg are often estimated using matrix pricing methods.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:242,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Two non-callable, fixed-coupon bonds have the same maturity date. One trades at a discount; the other trades at a premium. If the yield stays constant until the bonds mature and neither defaults, the two bonds’ prices will, over time:",
    options: ['diverge.', 'converge.', 'remain unchanged.'],
    correctAnswer: 'converge.', // Index of correct option
    back: "A is correct. The prices will converge because of the “pull-to-par” effect. As the maturity date nears, the present values of future cash flows will fall or rise to the par value, provided that the issuer does not default.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:243,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Describe the maturity effect.",
    options: [' ', ' ', ' '],
    correctAnswer: 'Generally, for two bonds that are identical except for their times-to-maturity, the longer-maturity bond will have a larger percentage price change than will the shorter-maturity bond when yields change by the same amount.', // Index of correct option
    back: "Generally, for two bonds that are identical except for their times-to-maturity, the longer-maturity bond will have a larger percentage price change than will the shorter-maturity bond when yields change by the same amount.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:244,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Describe the coupon effect.",
    options: [' ', ' ', ' '],
    correctAnswer: 'Given two non-callable, fixed-coupon bonds that have different coupons but are otherwise identical, for a change in yield, the lower-coupon bond will have a greater percentage price change than the higher-coupon bond.', // Index of correct option
    back: "Given two non-callable, fixed-coupon bonds that have different coupons but are otherwise identical, for a change in yield, the lower-coupon bond will have a greater percentage price change than the higher-coupon bond.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:245,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following is not required for a bond investor’s rate of return on a bond investment to equal the bond’s YTM?",
    options: ['The issuer may default on one, but only one, coupon payment.', 'Coupon payments are reinvested at the same rate as the YTM.', 'The bond is held to maturity.'],
    correctAnswer: 'The issuer may default on one, but only one, coupon payment.', // Index of correct option
    back: "B is correct. For a bond investor to earn the YTM, the issuer must make all coupon and principal payments on their scheduled dates. A is incorrect because a bond investor does have to hold the bond to maturity to earn the YTM. C is incorrect because a bond investor does have to reinvest coupons at the same rate as the YTM to earn the YTM.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:246,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Identify the following statement as true or false: Regulatory uncertainty is a non-trivial risk for investors in cryptocurrencies.",
    options: [' ', ' ', ' '],
    correctAnswer: 'True. Regulatory uncertainty is a non-trivial risk for investors in cryptocurrencies because there is considerable risk of fraud and criminal activity among participants, and legal protection over these assets remains uncertain. Regulation of cryptocurrencies is evolving; some countries have adopted them, while some have banned them altogether.', // Index of correct option
    back: "True. Regulatory uncertainty is a non-trivial risk for investors in cryptocurrencies because there is considerable risk of fraud and criminal activity among participants, and legal protection over these assets remains uncertain. Regulation of cryptocurrencies is evolving; some countries have adopted them, while some have banned them altogether.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:247,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "More institutional investors are allocating capital to cryptocurrencies because of their:",
    options: ['low correlation with other traditional asset classes.', 'high expected cash flow.', 'low price volatility.'],
    correctAnswer: 'low correlation with other traditional asset classes.', // Index of correct option
    back: "The correct answer is C. The value of Bitcoin and other cryptocurrencies is based solely on asset appreciation, with no underlying cash flows. Historically, their price volatility has been extremely high. As such, cryptocurrencies are often considered a high-risk investment. Nevertheless, more institutional investors allocate their investment into cryptocurrencies because of the low historical correlation with other traditional asset classes, providing potential diversification benefits to a portfolio.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:248,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Determine the correct answers to fill in the blanks: DeFi is loosely defined as a marketplace for _________________ that allows for financial transactions to take place and to be recorded on the _________________ without a central coordinating mechanism. DeFi seeks to design, combine, and develop various _____________________ as building blocks for sophisticated financial products and services.",
    options: [' ', ' ', ' '],
    correctAnswer: 'DeFi is loosely defined as a marketplace for dApps (or decentralized applications) that allow for financial transactions to take place and to be recorded on the blockchain without a central coordinating mechanism. DeFi seeks to design, combine, and develop various open-source financial applications as building blocks for sophisticated financial products and services.', // Index of correct option
    back: "DeFi is loosely defined as a marketplace for dApps (or decentralized applications) that allow for financial transactions to take place and to be recorded on the blockchain without a central coordinating mechanism. DeFi seeks to design, combine, and develop various open-source financial applications as building blocks for sophisticated financial products and services.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:249,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: ' multiple-choice', // flashcard or multiple-choice
    front: "The ownership and exchange of digital assets on permissionless networks are usually recorded on a:",
    options: ['centralized ledger maintained by a central intermediary.', 'decentralized ledger maintained by a central intermediary.', 'decentralized ledger without any central intermediary.'],
    correctAnswer: 'decentralized ledger without any central intermediary.', // Index of correct option
    back: "The correct answer is C. The ownership and exchange of digital assets on permissionless networks are generally recorded on a distributed (i.e., decentralized) digital ledger using cryptography and enhanced algorithms without the use of any central intermediary.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:250,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Identify the following statement as true or false: The legal protection regulations on securities and commodities are generally applicable to digital assets.",
    options: [' ', ' ', ' '],
    correctAnswer: 'False. Whereas legal and regulatory standards for traditional financial instruments are well developed, legally tested, and proven; widely and uniformly enforceable; and often comparable across different jurisdictions and legal systems, comprehensive rules that are specific to digital assets—their formation, trading, and legal standards—are being developed. Additionally, the various digital exchanges on which digital currencies are traded are typically not as heavily regulated as traditional financial markets. Consequently, certain irregular market behaviors, such as price manipulation and outright fraud, are not always prohibited on a digital exchange.', // Index of correct option
    back: "False. Whereas legal and regulatory standards for traditional financial instruments are well developed, legally tested, and proven; widely and uniformly enforceable; and often comparable across different jurisdictions and legal systems, comprehensive rules that are specific to digital assets—their formation, trading, and legal standards—are being developed. Additionally, the various digital exchanges on which digital currencies are traded are typically not as heavily regulated as traditional financial markets. Consequently, certain irregular market behaviors, such as price manipulation and outright fraud, are not always prohibited on a digital exchange.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:251,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "The market value of a digital asset is primarily driven by:",
    options: ['the future price expectation of speculators.', 'the future earnings generated from the digital assets.', 'the cryptographic algorithm of the blockchain network.'],
    correctAnswer: 'the future price expectation of speculators.', // Index of correct option
    back: "The correct answer is A. Unlike financial assets, most digital assets do not have an inherent value based on underlying assets or on the expected cash flow that can be generated. In other words, digital assets do not have a fundamental economic value. Their prices depend solely on the expected asset appreciation due to the perceived scarcity value and the potential ability to transfer value in the future; however, that value reflects market expectations at the time the transaction takes place.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:252,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "The process where a node on a blockchain network pledges its digital asset to verify a new block’s validity is called:",
    options: ['proof of stake.', 'proof of work.', 'tokenization.'],
    correctAnswer: 'proof of stake.', // Index of correct option
    back: "The correct answer is C. This proof-of-stake protocol requires selected participants on a blockchain network, the validators, to pledge digital assets to vouch for the block’s validity. This stake signals to the network that a validator is available to verify the veracity of a transaction and propose a block. Other validators who stake a digital asset to the network must then attest to the validity of proposed block. Validators benefit from both proposing and attesting to the validity of blocks that have been proposed by other participants in a similar staking process in the form of new digital assets.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },


  {
    id:253,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'flashcard', // flashcard or multiple-choice
    front: "Identify the following statement as true or false: Prices of cryptocurrencies can be volatile because there are finite limits on the total amount of currencies that may be issued.",
    options: [' ', ' ', ' '],
    correctAnswer: 'False. Prices of cryptocurrencies have been volatile because there is no consensus on how to value cryptocurrencies. The apparent lack of clear fundamentals underlying these currencies has contributed to their volatility.', // Index of correct option
    back: "False. Prices of cryptocurrencies have been volatile because there is no consensus on how to value cryptocurrencies. The apparent lack of clear fundamentals underlying these currencies has contributed to their volatility.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:254,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following is not a potential benefit of distributed ledger technology?",
    options: ['Immutable and secure transaction records', 'Facilitation of smart contracts', 'Energy-efficient way of record keeping'],
    correctAnswer: 'Energy-efficient way of record keeping', // Index of correct option
    back: "The correct answer is B. Distributed ledger technology provides greater accuracy, transparency, and security in record keeping; enables faster transfer of ownership; and enables peer-to-peer interactions. A DLT network relies on certain consensus mechanisms in which all nodes that are connected on the network agree on new transactions and ledger updates. Once verified by all the nodes of the network, the transaction ledger is immutable and is kept by each of the nodes. However, the transaction validation process requires material computational power of all the miners on the network, especially in the case of proof-of-work consensus protocol.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:255,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Early investors in cryptocurrencies have enjoyed significant price appreciation but many later-stage investors suffered huge losses most likely because:",
    options: ['cryptocurrencies have increased their appeal to institutional investors.', 'blockchain technology favors early-stage investors.', 'there are substantial price fluctuations in cryptocurrencies.'],
    correctAnswer: 'there are substantial price fluctuations in cryptocurrencies.', // Index of correct option
    back: "The correct answer is B. Because cryptocurrencies are a relatively new innovation, their market is subject to rapid price swings, changes, and uncertainty. Their prices have been extremely volatile over the years, and price drawdowns were often much more substantial than for traditional asset classes. As a result, later-stage investors may suffer huge losses depending on their points of entry and exit.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:256,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Bitcoin as an alternative investment has historically exhibited:",
    options: ['high return, high risk, and low correlations with traditional assets.', 'low return, low risk, and high correlations with traditional assets.', 'high return, high risk, and high correlations with traditional assets.'],
    correctAnswer: 'high return, high risk, and low correlations with traditional assets.', // Index of correct option
    back: "The correct answer is B. Despite no future cash flow generation, Bitcoin as an alternative investment has been characterized by high return, high volatility, and low correlations with traditional asset classes.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  {
    id:257,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A futures-based cryptocurrency ETF seeks to:",
    options: ['replicate digital asset investment returns by investing directly in cryptocurrencies.', 'gain exposure to cryptocurrencies through cash and cryptocurrency derivatives.', 'gain exposure to the cryptocurrency theme by investing in public equities related to the digital asset sector.'],
    correctAnswer: 'gain exposure to cryptocurrencies through cash and cryptocurrency derivatives.', // Index of correct option
    back: "The correct answer is A. A futures-based cryptocurrency ETF seeks to replicate digital asset investment returns by cash and cryptocurrency derivatives (specifically, futures).", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:258,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "An indirect investment in digital assets can be made through:",
    options: ['entering into cryptocurrency futures.', 'purchasing Bitcoins on cryptocurrency wallets.', 'participating in the initial coin offering of a new digital token.'],
    correctAnswer: 'entering into cryptocurrency futures.', // Index of correct option
    back: "The correct answer is A. Investors interested in an indirect investment in digital assets can trade cryptocurrency futures on established exchanges, such as the Chicago Mercantile Exchange. However, the purchase of Bitcoins and buying new tokens through an initial coin offering are direct forms of investment.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:259,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A special type of cryptocurrency that is backed by and pegged to a fiat currency is called:",
    options: ['altcoin.', 'stablecoin.', 'meme coin.'],
    correctAnswer: 'stablecoin.', // Index of correct option
    back: "The correct answer is B. A stablecoin is designed to maintain a stable value by pegging its value to another asset and is collateralized by a basket of assets, typically a fiat currency, precious metals, or other cryptocurrencies.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:260,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "Which of the following statements about fixed-income and equity indexes is correct?",
    options: ['There is more turnover in equity indexes than in fixed-income indexes.', 'Fixed-income indexes often have more constituent securities than equity indexes.', 'Fixed-income index constituents are typically equally weighted, while equity index constituents are typically weighted by issuers’ market capitalization.'],
    correctAnswer: 'Fixed-income indexes often have more constituent securities than equity indexes.', // Index of correct option
    back: "Fixed-income indexes often have more constituent securities than equity indexes because issuers tend to have many types of instruments outstanding, and governments issue large amounts of fixed-income securities but not equity securities. The finite maturity of bonds and the higher frequency of new issuance lead to far more turnover in fixed-income indexes than in equity indexes. Fixed-income index constituents are usually weighted by market value of debt outstanding, whereas equity indexes are weighted by issuers’ market capitalizations.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:261,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "The Bloomberg Barclays Global Aggregate Index includes:",
    options: ['high-yield and unrated issuers.', 'all issuer sizes.', 'issuers in multiple currencies.'],
    correctAnswer: 'issuers in multiple currencies.', // Index of correct option
    back: "The Bloomberg Barclays Global Aggregate Index includes fixed-coupon capital market securities from all major issuer types in 28 developed and emerging markets that meet the inclusion criteria. However, the index excludes high-yield and unrated debt instruments and those that do not meet minimum issuance size.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:262,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A debut issuer seeking to sell its bonds only to a select group of investors will most likely undertake a:",
    options: ['private placement.', 'shelf registration.', 'public offering.'],
    correctAnswer: 'private placement.', // Index of correct option
    back: "Bonds can be sold via a private placement, in which only a select group of investors or a single investor purchases the bonds. Bonds can also be sold in a public offering in which any member of the public may buy the bonds. Frequent bond issuers use a shelf registration, which is updated regularly and may be used for a range of future bond issuances.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:263,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A frequent bond issuer that seeks flexibility to issue bonds opportunistically when market conditions are favorable would most likely use a:",
    options: ['private placement.', 'reopening.', 'shelf offering.'],
    correctAnswer: 'shelf offering.', // Index of correct option
    back: "Frequent issuers of bonds have ready access to the bond market and often choose issuance timing on an opportunistic basis, when market conditions are most favorable. Frequent bond issuers use a shelf registration or a broad, all-encompassing offering circular that is updated regularly and may be used for a range of future bond issuances. A less common strategy is to increase the size of an existing bond with a price significantly different from par, which is referred to as the reopening of an existing bond. In a private placement, only a selected investor or group of investors may buy the bonds.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:264,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: 'multiple-choice', // flashcard or multiple-choice
    front: "A fixed-income mutual fund that is required to invest in only investment-grade bonds would most likely invest in:",
    options: ['BB+ rated bonds.', 'BBB- rated bonds.', 'B rated bonds.'],
    correctAnswer: 'BBB- rated bonds.', // Index of correct option
    back: "Both B and BB+ rated bonds are considered high-yield bonds. A BBB- rated bond is considered the lowest investment-grade bond.", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

   {
    id:265,
    categoryId: 'cfa-level1',
    subcategoryId: '',
    type: '', // flashcard or multiple-choice
    front: " ",
    options: [' ', ' ', ' '],
    correctAnswer: '', // Index of correct option
    back: "", // Index of correct option
    correctAnswers: 0,
    incorrectAnswers: 0
  },

  
  
];

export { flashcardData, parentCategories, subcategories };