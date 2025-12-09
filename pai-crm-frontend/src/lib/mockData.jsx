
import { subDays, addDays } from 'date-fns';

const customers = [
    { 
        id: 'c1', 
        first_name: 'ישראל', 
        last_name: 'ישראלי', 
        display_name: 'ישראל ישראלי', 
        id_number: '123456789', 
        internal_id: 'C-1001', 
        gender: 'male', 
        birth_date: '1985-05-15', 
        id_type: 'id_card', 
        country: 'Israel', 
        id_issue_date: '2005-05-15',
        id_expiry_date: '2035-05-15',
        status: 'active', 
        customer_type: 'Private',
        classification: 'רגיל',
        customer_standing: 'טוב',
        marketer_name: 'אבי גולדן',
        identifier_name: 'משה כהן',
        marketing_plan: 'תכנית בסיסית',
        username: 'israel123',
        is_locked: false,
        risk_level: 2,
        phone: '050-1234567', 
        email: 'israel@example.com', 
        address: 'הרצל 1, תל אביב', 
        registration_date: '2022-01-20',
        closing_date: null,
        documents_uploaded: true,
        last_editor: 'מנהל המערכת',
        notes: 'לקוח טוב ומשלם בזמן',
        created_date: '2022-01-20',
        updated_date: '2024-01-15'
    },
        { 
        id: 'c4', 
        first_name: 'רבקה', 
        last_name: 'ישראלי', 
        display_name: 'רבקה ישראלי', 
        id_number: '123496789', 
        internal_id: 'C-1008', 
        gender: 'male', 
        birth_date: '1985-05-15', 
        id_type: 'id_card', 
        country: 'Israel', 
        id_issue_date: '2005-05-15',
        id_expiry_date: '2035-05-15',
        status: 'active', 
        customer_type: 'Private',
        classification: 'רגיל',
        customer_standing: 'טוב',
        marketer_name: 'אבי גולדן',
        identifier_name: 'משה כהן',
        marketing_plan: 'תכנית בסיסית',
        username: 'israel123',
        is_locked: false,
        risk_level: 2,
        phone: '050-1234567', 
        email: 'israel@example.com', 
        address: 'הרצל 1, תל אביב', 
        registration_date: '2022-01-20',
        closing_date: null,
        documents_uploaded: true,
        last_editor: 'מנהל המערכת',
        notes: 'לקוח טוב ומשלם בזמן',
        created_date: '2022-01-20',
        updated_date: '2024-01-15'
    },
    { 
        id: 'c2', 
        first_name: 'משה', 
        last_name: 'כהן', 
        display_name: 'משה כהן', 
        id_number: '987654321', 
        internal_id: 'C-1002', 
        gender: 'male', 
        birth_date: '1990-11-30', 
        id_type: 'id_card', 
        country: 'Israel',
        id_issue_date: '2008-11-30',
        id_expiry_date: '2038-11-30',
        status: 'pending', 
        customer_type: 'Business',
        classification: 'VIP',
        customer_standing: 'מצוין',
        marketer_name: 'גלית כסף',
        identifier_name: 'דוד לוי',
        marketing_plan: 'תכנית עסקית',
        username: 'moshe456',
        is_locked: false,
        risk_level: 1,
        phone: '052-7654321', 
        email: 'moshe@example.com', 
        address: 'זבוטינסקי 10, ירושלים', 
        registration_date: '2023-03-10',
        closing_date: null,
        documents_uploaded: false,
        last_editor: 'יעל שמעון',
        notes: 'לקוח עסקי חשוב',
        created_date: '2023-03-10',
        updated_date: '2024-02-20'
    },
    { 
        id: 'c3', 
        first_name: 'דנה', 
        last_name: 'לוי', 
        display_name: 'דנה לוי', 
        id_number: '112233445', 
        internal_id: 'C-1003', 
        gender: 'female', 
        birth_date: '1992-02-20', 
        id_type: 'passport', 
        country: 'Israel',
        id_issue_date: '2012-02-20',
        id_expiry_date: '2032-02-20',
        status: 'blocked', 
        customer_type: 'Private',
        classification: 'חדש',
        customer_standing: 'בעייתי',
        marketer_name: 'אבי גולדן',
        identifier_name: 'שרה כהן',
        marketing_plan: 'תכנית מוגבלת',
        username: 'dana789',
        is_locked: true,
        risk_level: 5,
        phone: '054-1122334', 
        email: 'dana@example.com', 
        address: 'רוטשילד 5, חיפה', 
        registration_date: '2021-11-05',
        closing_date: '2024-01-01',
        documents_uploaded: true,
        last_editor: 'מנהל סיכונים',
        notes: 'לקוח חסום בשל חובות',
        created_date: '2021-11-05',
        updated_date: '2024-01-01'
    },
];

const agents = [
    {
        id: 'a1',
        first_name: 'יוסי',
        last_name: 'כהן',
        agent_number: 'A-001',
        display_name: 'יוסי כהן',
        branch_number: '101',
        birth_date: '1985-03-15',
        gender: 'male',
        id_type: 'id_card',
        id_number: '123456789',
        id_issue_date: '2020-01-01',
        id_expiry_date: '2030-01-01',
        country: 'Israel',
        status: 'active',
        agent_type: 'Senior',
        classification: 'משווק',
        marketing_plan: 'תכנית מתקדמת',
        agent_standing: 'מעולה',
        marketer_name: 'יוסי כהן',
        risk_level: 1,
        username: 'ycohen',
        documents_uploaded: true,
        is_locked: false,
        closed_at: null,
        phone: '050-1234567',
        email: 'yossi.cohen@example.com',
        commission_rate: 12.5,
        hire_date: '2020-01-15',
        notes: 'משווק ותיק עם ביצועים מעולים',
        created_date: '2020-01-15T10:00:00Z',
        updated_date: '2024-01-15T10:00:00Z'
    },
    {
        id: 'a2',
        first_name: 'מירי',
        last_name: 'לוי',
        agent_number: 'A-002',
        display_name: 'מירי לוי',
        branch_number: '102',
        birth_date: '1990-07-22',
        gender: 'female',
        id_type: 'id_card',
        id_number: '987654321',
        id_issue_date: '2021-06-01',
        id_expiry_date: '2031-06-01',
        country: 'Israel',
        status: 'active',
        agent_type: 'Junior',
        classification: 'משווק',
        marketing_plan: 'תכנית בסיסית',
        agent_standing: 'טוב',
        marketer_name: 'מירי לוי',
        risk_level: 2,
        username: 'mlevy',
        documents_uploaded: true,
        is_locked: false,
        closed_at: null,
        phone: '052-9876543',
        email: 'miri.levy@example.com',
        commission_rate: 8.0,
        hire_date: '2021-06-15',
        notes: 'משווקת חדשה עם פוטנציאל גבוה',
        created_date: '2021-06-15T09:00:00Z',
        updated_date: '2024-01-15T09:00:00Z'
    },
    {
        id: 'a3',
        first_name: 'דוד',
        last_name: 'שמעון',
        agent_number: 'A-003',
        display_name: 'דוד שמעון',
        branch_number: '103',
        birth_date: '1982-11-10',
        gender: 'male',
        id_type: 'id_card',
        id_number: '456789123',
        id_issue_date: '2019-03-15',
        id_expiry_date: '2029-03-15',
        country: 'Israel',
        status: 'active',
        agent_type: 'Manager',
        classification: 'מנהל',
        marketing_plan: 'תכנית מנהלים',
        agent_standing: 'מעולה',
        marketer_name: 'דוד שמעון',
        risk_level: 1,
        username: 'dshimon',
        documents_uploaded: true,
        is_locked: false,
        closed_at: null,
        phone: '054-5555555',
        email: 'david.shimon@example.com',
        commission_rate: 15.0,
        hire_date: '2019-04-01',
        notes: 'מנהל מכירות מנוסה',
        created_date: '2019-04-01T08:00:00Z',
        updated_date: '2024-01-15T08:00:00Z'
    }
];

const communications = [
  { id: 'comm1', entity_id: 'c1', entity_type: 'customer', type: 'call', subject: 'בירור חשבונית', content: 'הלקוח התקשר לברר לגבי חיוב בחשבונית אחרונה. הוסבר לו פירוט החיובים.', agent_name: 'דנה כהן', status: 'closed', priority: 'medium', created_date: subDays(new Date(), 2), follow_up_date: null },
  { id: 'comm2', entity_id: 'c1', entity_type: 'customer', type: 'email', subject: 'שליחת הצעה חדשה', content: 'נשלחה ללקוח הצעה למסלול פרימיום משודרג. ממתין לתשובה.', agent_name: 'אביב גורן', status: 'pending', priority: 'low', created_date: subDays(new Date(), 5), follow_up_date: addDays(new Date(), 3) },
  { id: 'comm3', entity_id: 'c2', entity_type: 'customer', type: 'sms', subject: 'תזכורת פגישה', content: 'תזכורת לגבי פגישה מחר ב-10:00 במשרדינו.', agent_name: 'מערכת אוטומטית', status: 'closed', priority: 'high', created_date: subDays(new Date(), 1), follow_up_date: null },
  { id: 'comm4', entity_id: 'a1', entity_type: 'agent', type: 'meeting', subject: 'פגישת סיכום רבעון', content: 'סיכום יעדי מכירות לרבעון Q2 וקביעת יעדים ל-Q3.', agent_name: 'מנהל מכירות', status: 'closed', priority: 'high', created_date: subDays(new Date(), 10), follow_up_date: null },
  { id: 'comm5', entity_id: 'c3', entity_type: 'customer', type: 'chat', subject: 'תמיכה טכנית - בעיית התחברות', content: 'הלקוח דיווח על בעיה בהתחברות לאפליקציה. הנושא טופל.', agent_name: 'רוני לוי', status: 'closed', priority: 'medium', created_date: subDays(new Date(), 3), follow_up_date: null },
  { id: 'comm6', entity_id: 'a1', entity_type: 'agent', type: 'email', subject: 'חומרים שיווקיים חדשים', content: 'שלום יוסי, מצורפים חומרים שיווקיים מעודכנים לקראת קמפיין הקיץ.', agent_name: 'שירן המנהלת', status: 'closed', priority: 'low', created_date: subDays(new Date(), 8), follow_up_date: null },
  { id: 'comm7', entity_id: 'a2', entity_type: 'agent', type: 'call', subject: 'שיחת היכרות', content: 'שיחה ראשונית עם המשווקת החדשה, מעבר על מערכות ונהלים.', agent_name: 'מנהל מכירות', status: 'closed', priority: 'medium', created_date: subDays(new Date(), 15), follow_up_date: null },
  { id: 'comm8', entity_id: 'c4', entity_type: 'customer', type: 'call', subject: 'פנייה בנוגע להרחבת שירות', content: 'הלקוח מעוניין להוסיף כרטיס נוסף לעסק.', agent_name: 'אביב גורן', status: 'open', priority: 'high', created_date: subDays(new Date(), 1), follow_up_date: addDays(new Date(), 1) },
];

const bcards = [
    { 
        id: 'b1', 
        entity_id: 'c1', 
        entity_type: 'customer',
        card_number: '1234', 
        card_token: 'TKN1234', 
        card_type: 'premium', 
        status: 'active', 
        issue_date: '2022-02-01', 
        expiry_date: '2026-02-28', 
        balance: 5000, 
        monthly_limit: 10000 
    },
    { 
        id: 'b2', 
        entity_id: 'c2', 
        entity_type: 'customer',
        card_number: '5678', 
        card_token: 'TKN5678', 
        card_type: 'standard', 
        status: 'pending', 
        issue_date: '2023-03-15', 
        expiry_date: '2027-03-31', 
        balance: 1500, 
        monthly_limit: 5000 
    },
    {
        id: 'b3',
        entity_id: 'c1',
        entity_type: 'customer',
        card_number: '9876',
        card_token: 'TKN9876',
        card_type: 'business',
        status: 'blocked',
        issue_date: '2021-06-10',
        expiry_date: '2025-06-30',
        balance: 0,
        monthly_limit: 15000
    },
    {
        id: 'b4',
        entity_id: 'a1',
        entity_type: 'agent',
        card_number: '1122',
        card_token: 'TKN1122',
        card_type: 'business',
        status: 'active',
        issue_date: '2023-01-01',
        expiry_date: '2027-01-31',
        balance: 7500,
        monthly_limit: 20000
    }
];

const creditCards = [
    // Credit card for customer c1
    { 
        id: 'cc1',
        entity_id: 'c1',
        entity_type: 'customer',
        cardholder_name: 'ישראל ישראלי',
        card_type: 'MasterCard',
        credit_company: 'Isracard',
        last_4_digits: '5555',
        expiry_date: '12/26',
        currency: 'ILS',
        status: 'active'
    },
    // Credit card for agent a2
    {
        id: 'cc2',
        entity_id: 'a2',
        entity_type: 'agent',
        cardholder_name: 'גלית כסף',
        card_type: 'Visa',
        credit_company: 'Cal',
        last_4_digits: '7777',
        expiry_date: '08/25',
        currency: 'ILS',
        status: 'active'
    }
];

const contacts = [
    // Customer contacts
    { id: 'con-1', entity_id: 'c1', entity_type: 'customer', type: 'address', sub_type: 'ראשי', value: 'אשר אריאל 7', city: 'ראשון לציון', country: 'ישראל', zip_code: '7546411', is_primary: true },
    { id: 'con-2', entity_id: 'c1', entity_type: 'customer', type: 'phone', sub_type: 'נייד', value: '052-4494040', country: 'ישראל', is_primary: true },
    { id: 'con-3', entity_id: 'c1', entity_type: 'customer', type: 'email', sub_type: 'ראשי', value: 'hodaya.s@example.com', is_primary: true },
    { id: 'con-4', entity_id: 'c2', entity_type: 'customer', type: 'address', sub_type: 'ראשי', value: 'הנרקיסים 15', city: 'תל אביב', country: 'ישראל', zip_code: '6789012', is_primary: true },
    { id: 'con-5', entity_id: 'c2', entity_type: 'customer', type: 'phone', sub_type: 'נייד', value: '054-1234567', country: 'ישראל', is_primary: true },
    { id: 'con-6', entity_id: 'c2', entity_type: 'customer', type: 'email', sub_type: 'ראשי', value: 'yossi.c@example.com', is_primary: true },
    
    // Agent contacts
    { id: 'con-7', entity_id: 'a1', entity_type: 'agent', type: 'address', sub_type: 'משרד', value: 'דרך מנחם בגין 121', city: 'תל אביב', country: 'ישראל', zip_code: '6701203', is_primary: true },
    { id: 'con-8', entity_id: 'a1', entity_type: 'agent', type: 'phone', sub_type: 'משרד', value: '03-9876543', country: 'ישראל', is_primary: true },
    { id: 'con-9', entity_id: 'a1', entity_type: 'agent', type: 'email', sub_type: 'ראשי', value: 'info@pai.co.il', is_primary: true },
];

const cardTransactions = [
    // Transactions for card b1 (ישראל ישראלי - כרטיס 1234)
    { id: 'tr1', card_id: 'b1', transaction_date: '2024-01-15', transaction_type: 'charge', amount: -250, description: 'קניה בסופר', merchant: 'שופרסל', status: 'completed', reference_number: 'REF001' },
    { id: 'tr2', card_id: 'b1', transaction_date: '2024-01-14', transaction_type: 'payment', amount: 1000, description: 'הפקדה', merchant: 'PAI', status: 'completed', reference_number: 'REF002' },
    { id: 'tr3', card_id: 'b1', transaction_date: '2024-01-13', transaction_type: 'charge', amount: -120, description: 'תחבורה', merchant: 'רב קו', status: 'completed', reference_number: 'REF003' },
    
    // Transactions for card b2 (משה כהן - כרטיס 5678)
    { id: 'tr4', card_id: 'b2', transaction_date: '2024-01-16', transaction_type: 'charge', amount: -75, description: 'קפה', merchant: 'ארומה', status: 'completed', reference_number: 'REF004' },
    { id: 'tr5', card_id: 'b2', transaction_date: '2024-01-15', transaction_type: 'payment', amount: 500, description: 'העברה', merchant: 'PAI', status: 'pending', reference_number: 'REF005' },

    // Transactions for card b4 (אבי גולדן - כרטיס 1122)
    { id: 'tr6', card_id: 'b4', transaction_date: '2024-03-01', transaction_type: 'charge', amount: -500, description: 'פרסום דיגיטלי', merchant: 'Google Ads', status: 'completed', reference_number: 'REF006' },
    { id: 'tr7', card_id: 'b4', transaction_date: '2024-02-28', transaction_type: 'payment', amount: 2000, description: 'טעינת כרטיס', merchant: 'PAI', status: 'completed', reference_number: 'REF007' },
];

const wallets = [
    // Wallets for customer c1 (ישראל ישראלי)
    { id: 'w1', entity_id: 'c1', entity_type: 'customer', currency_code: 'ILS', currency_name: 'New Israeli Shekel', balance: 935.52, wallet_number: '70023', status: 'active', wallet_type: 'פעיל' },
    { id: 'w2', entity_id: 'c1', entity_type: 'customer', currency_code: 'USD', currency_name: 'US Dollar', balance: 0, wallet_number: '30024', status: 'active', wallet_type: 'פעיל' },
    { id: 'w3', entity_id: 'c1', entity_type: 'customer', currency_code: 'EUR', currency_name: 'Euro', balance: 272.55, wallet_number: '30097', status: 'active', wallet_type: 'פעיל' },
    { id: 'w4', entity_id: 'c1', entity_type: 'customer', currency_code: 'USD', currency_name: 'United States Dollar', balance: 770.83, wallet_number: '70050', status: 'active', wallet_type: 'פעיל' },
    { id: 'w5', entity_id: 'c1', entity_type: 'customer', currency_code: 'EUR', currency_name: 'Euro', balance: 0, wallet_number: '79341', status: 'active', wallet_type: 'פעיל' },
    
    // Wallets for customer c2 (משה כהן)
    { id: 'w6', entity_id: 'c2', entity_type: 'customer', currency_code: 'ILS', currency_name: 'New Israeli Shekel', balance: 1250.75, wallet_number: '80045', status: 'active', wallet_type: 'פעיל' },
    { id: 'w7', entity_id: 'c2', entity_type: 'customer', currency_code: 'USD', currency_name: 'US Dollar', balance: 500.25, wallet_number: '80046', status: 'active', wallet_type: 'פעיל' },
    
    // Wallets for agent a1 (אבי גולדן)
    { id: 'w8', entity_id: 'a1', entity_type: 'agent', currency_code: 'ILS', currency_name: 'New Israeli Shekel', balance: 15420.80, wallet_number: '90001', status: 'active', wallet_type: 'פעיל' },
    { id: 'w9', entity_id: 'a1', entity_type: 'agent', currency_code: 'USD', currency_name: 'US Dollar', balance: 2850.50, wallet_number: '90002', status: 'active', wallet_type: 'פעיל' },
    { id: 'w10', entity_id: 'a1', entity_type: 'agent', currency_code: 'EUR', currency_name: 'Euro', balance: 1750.25, wallet_number: '90003', status: 'active', wallet_type: 'פעיל' },
];

const walletTransactions = [
    // Transactions for wallet w1 (ישראל ישראלי - ILS)
    { id: 'wt1', wallet_id: 'w1', transaction_date: '2025-07-21T11:43:18Z', description: 'העברה מארנק', amount: -65.58, reference_number: 'WT-REF-001' },
    { id: 'wt2', wallet_id: 'w1', transaction_date: '2025-07-21T10:53:50Z', description: 'טעינת כרטיס PAI', amount: -100.00, reference_number: 'WT-REF-002' },
    { id: 'wt3', wallet_id: 'w1', transaction_date: '2025-07-17T21:00:13Z', description: 'הפקדה לחשבון', amount: 1200.00, reference_number: 'WT-REF-003' },

    // Transactions for wallet w7 (משה כהן - USD)
    { id: 'wt4', wallet_id: 'w7', transaction_date: '2025-07-20T09:15:00Z', description: 'קבלת תשלום', amount: 750.00, reference_number: 'WT-REF-004' },
    { id: 'wt5', wallet_id: 'w7', transaction_date: '2025-07-18T14:30:00Z', description: 'המרה ל-ILS', amount: -249.75, reference_number: 'WT-REF-005' },
];

const bankAccounts = [
    // Bank accounts for customer c1 (ישראל ישראלי)
    {
        id: 'ba1',
        entity_id: 'c1',
        entity_type: 'customer',
        bank_code: '12',
        bank_name: 'בנק הפועלים',
        branch_code: '681',
        branch_name: 'ראשון לציון מרכז',
        account_number: '123456',
        account_type: 'current',
        account_holder_name: 'ישראל ישראלי',
        currency: 'ILS',
        status: 'active',
        is_primary: true
    },
    {
        id: 'ba2',
        entity_id: 'c1',
        entity_type: 'customer',
        bank_code: '10',
        bank_name: 'בנק לאומי',
        branch_code: '950',
        branch_name: 'תל אביב מרכז',
        account_number: '654321',
        account_type: 'savings',
        account_holder_name: 'ישראל ישראלי',
        currency: 'ILS',
        status: 'active',
        is_primary: false
    },
    // Bank account for customer c2 (משה כהן)
    {
        id: 'ba3',
        entity_id: 'c2',
        entity_type: 'customer',
        bank_code: '11',
        bank_name: 'בנק דיסקונט',
        branch_code: '172',
        branch_name: 'ירושלים מרכז',
        account_number: '789012',
        account_type: 'business',
        account_holder_name: 'משה כהן',
        currency: 'ILS',
        status: 'active',
        is_primary: true
    },
    // Bank account for agent a1 (אבי גולדן)
    {
        id: 'ba4',
        entity_id: 'a1',
        entity_type: 'agent',
        bank_code: '12',
        bank_name: 'בנק הפועלים',
        branch_code: '681',
        branch_name: 'ראשון לציון מרכז',
        account_number: '345678',
        account_type: 'current',
        account_holder_name: 'אבי גולדן',
        currency: 'ILS',
        status: 'active',
        is_primary: true
    }
];

const groups = [
    { id: 'g1', group_name: 'לקוחות VIP', description: 'קבוצת לקוחות מובחרים', group_type: 'customer', status: 'active', created_by: 'מנהל המערכת', max_members: 50 },
    { id: 'g2', group_name: 'משווקים בכירים', description: 'קבוצת משווקים בכירים', group_type: 'agent', status: 'active', created_by: 'מנהל שיווק', max_members: 20 },
    { id: 'g3', group_name: 'קבוצת הנהלה', description: 'חברי הנהלה וצוות ניהול', group_type: 'mixed', status: 'active', created_by: 'מנכ"ל', max_members: 10 },
    { id: 'g4', group_name: 'לקוחות חדשים', description: 'לקוחות שהצטרפו החודש', group_type: 'customer', status: 'active', created_by: 'מנהל לקוחות', max_members: 100 }
];

const groupMemberships = [
    // Customer c1 memberships
    { id: 'gm1', group_id: 'g1', entity_id: 'c1', entity_type: 'customer', membership_type: 'member', join_date: '2024-01-15', status: 'active' },
    { id: 'gm2', group_id: 'g3', entity_id: 'c1', entity_type: 'customer', membership_type: 'member', join_date: '2024-02-01', status: 'active' },
    
    // Customer c2 memberships
    { id: 'gm3', group_id: 'g4', entity_id: 'c2', entity_type: 'customer', membership_type: 'member', join_date: '2024-03-10', status: 'active' },
    
    // Agent a1 memberships
    { id: 'gm4', group_id: 'g2', entity_id: 'a1', entity_type: 'agent', membership_type: 'admin', join_date: '2023-01-01', status: 'active' },
    { id: 'gm5', group_id: 'g3', entity_id: 'a1', entity_type: 'agent', membership_type: 'owner', join_date: '2023-01-01', status: 'active' },
    
    // Agent a2 memberships
    { id: 'gm6', group_id: 'g2', entity_id: 'a2', entity_type: 'agent', membership_type: 'member', join_date: '2022-05-15', status: 'active' }
];

const documents = [
    {
        id: 'doc1',
        entity_id: 'c1',
        entity_type: 'customer',
        document_name: 'תעודת זהות',
        status: 'approved',
        notes: 'ת.ז. של ישראל ישראלי, הכל תקין',
        expiry_date: '2035-05-15',
        upload_date: '2024-07-21T10:30:00Z',
        file_url: '#',
        upload_confirmed: true,
        last_editor: 'מנהל המערכת'
    },
    {
        id: 'doc2',
        entity_id: 'c1',
        entity_type: 'customer',
        document_name: 'חוזה חתום',
        status: 'approved',
        notes: '',
        expiry_date: null,
        upload_date: '2024-07-20T15:00:00Z',
        file_url: '#',
        upload_confirmed: true,
        last_editor: 'מנהל המערכת'
    },
    {
        id: 'doc3',
        entity_id: 'c2',
        entity_type: 'customer',
        document_name: 'אישור ניהול עסק',
        status: 'pending',
        notes: 'ממתין לאישור מנהל',
        expiry_date: '2025-12-31',
        upload_date: '2024-07-22T09:00:00Z',
        file_url: '#',
        upload_confirmed: false,
        last_editor: 'יעל שמעון'
    }
];

const callLogs = [
    {
        id: 'call1',
        entity_id: 'c1',
        entity_type: 'customer',
        call_date: '2024-07-21T14:30:00Z',
        caller: 'ישראל ישראלי',
        subject: 'בקשה לפרטים על כרטיס חדש',
        content: '<p>הלקוח התקשר לבקש פרטים על כרטיס PAI חדש. הסברתי לו על היתרונות והתעריפים. הלקוח מעוניין לקבל הצעה מפורטת.</p><p><strong>פעולות לביצוע:</strong></p><ul><li>שליחת הצעה מפורטת</li><li>מעקב תוך שבוע</li></ul>',
        duration: 15,
        call_type: 'incoming',
        priority: 'medium',
        follow_up_required: true,
        follow_up_date: '2024-07-28',
        agent_name: 'יעל שמעון',
        status: 'follow_up_needed'
    },
    {
        id: 'call2',
        entity_id: 'c1',
        entity_type: 'customer',
        call_date: '2024-07-20T10:15:00Z',
        caller: 'יעל שמעון',
        subject: 'מעקב אחרי בעיה טכנית',
        content: '<p>התקשרתי ללקוח בנוגע לבעיה הטכנית שדווחה אתמול. הבעיה נפתרה על ידי מחלקת IT.</p><p>הלקוח שבע רצון מהטיפול המהיר.</p>',
        duration: 8,
        call_type: 'outgoing',
        priority: 'high',
        follow_up_required: false,
        follow_up_date: null,
        agent_name: 'יעל שמעון',
        status: 'completed'
    },
    {
        id: 'call3',
        entity_id: 'a1',
        entity_type: 'agent',
        call_date: '2024-07-19T16:45:00Z',
        caller: 'אבי גולדן',
        subject: 'בקשה לעדכון מסגרת אשראי',
        content: '<p>המשווק ביקש לעדכן את מסגרת האשראי שלו. נבדקו הנתונים הפיננסיים והבקשה אושרה.</p><p><strong>פרטים:</strong></p><ul><li>מסגרת חדשה: ₪50,000</li><li>תחילת תוקף: 01/08/2024</li></ul>',
        duration: 20,
        call_type: 'incoming',
        priority: 'medium',
        follow_up_required: false,
        follow_up_date: null,
        agent_name: 'מנהל האשראי',
        status: 'completed'
    }
];

const preferences = [
    // Agent preferences
    { id: 'p1', entity_id: 'a1', entity_type: 'agent', preference_type: 'timezone', value: 'Asia/Jerusalem' },
    { id: 'p2', entity_id: 'a1', entity_type: 'agent', preference_type: 'language', value: 'he' },
    { id: 'p3', entity_id: 'a2', entity_type: 'agent', preference_type: 'timezone', value: 'Europe/London' },
    
    // Customer preferences
    { id: 'p4', entity_id: 'c1', entity_type: 'customer', preference_type: 'language', value: 'he' },
    { id: 'p5', entity_id: 'c1', entity_type: 'customer', preference_type: 'timezone', value: 'Asia/Jerusalem' },
    { id: 'p6', entity_id: 'c2', entity_type: 'customer', preference_type: 'language', value: 'en' }
];

const systemUsers = [
    {
        id: 'su1',
        agent_id: 'a1',
        first_name: 'יעל',
        last_name: 'שמעון',
        username: 'yael.shimeon',
        email: 'yael@pai.com',
        phone: '050-1234567',
        role: 'admin',
        status: 'active',
        birth_date: '1985-03-15',
        gender: 'female',
        id_number: '123456789',
        hire_date: '2020-01-01',
        salary: 12000,
        commission_rate: 5,
        department: 'מכירות',
        is_locked: false,
        last_login: '2024-07-21T14:30:00Z',
        notes: 'מנהלת צוות מכירות'
    },
    {
        id: 'su2',
        agent_id: 'a1',
        first_name: 'דוד',
        last_name: 'לוי',
        username: 'david.levi',
        email: 'david@pai.com',
        phone: '052-9876543',
        role: 'user',
        status: 'active',
        birth_date: '1990-07-22',
        gender: 'male',
        id_number: '987654321',
        hire_date: '2022-06-15',
        salary: 8000,
        commission_rate: 3,
        department: 'שירות לקוחות',
        is_locked: false,
        last_login: '2024-07-20T09:15:00Z',
        notes: 'נציג שירות לקוחות בכיר'
    }
];

const stakeholders = [
    {
        id: 'sh1',
        agent_id: 'a1',
        first_name: 'משה',
        last_name: 'רוזן',
        stakeholder_type: 'partner',
        company: 'רוזן ושותפים',
        position: 'שותף בכיר',
        phone: '050-1111111',
        email: 'moshe.rozen@example.com',
        id_number: '111222333',
        birth_date: '1975-05-10',
        join_date: '2020-01-01',
        end_date: null,
        ownership_percentage: 25,
        investment_amount: 500000,
        status: 'active',
        notes: 'שותף מייסד'
    },
    {
        id: 'sh2',
        agent_id: 'a1',
        first_name: 'שרה',
        last_name: 'גולד',
        stakeholder_type: 'investor',
        company: 'קרן גולד',
        position: 'מנהלת השקעות',
        phone: '052-2222222',
        email: 'sarah.gold@example.com',
        id_number: '444555666',
        birth_date: '1980-08-15',
        join_date: '2021-06-01',
        end_date: null,
        ownership_percentage: 15,
        investment_amount: 300000,
        status: 'active',
        notes: 'משקיעה מובילה'
    },
    {
        id: 'sh3',
        agent_id: 'a1',
        first_name: 'דוד',
        last_name: 'כהן',
        stakeholder_type: 'advisor',
        company: 'יועץ עצמאי',
        position: 'יועץ עסקי',
        phone: '053-3333333',
        email: 'david.cohen@example.com',
        id_number: '777888999',
        birth_date: '1970-12-20',
        join_date: '2022-01-01',
        end_date: null,
        ownership_percentage: 0,
        investment_amount: 0,
        status: 'active',
        notes: 'יועץ לפיתוח עסקי'
    }
];

const pricingPlans = [
    {
        id: 'pp1',
        agent_id: 'a1',
        plan_name: 'תכנית בסיסית',
        plan_number: '1001',
        plan_type: 'רגילה',
        plan_subtype: 'חודשית',
        status: 'active',
        start_date: '2023-01-01',
        end_date: null,
        notes: 'תכנית ברירת המחדל ללקוחות חדשים.',
        last_updated_by: 'מנהל מערכת',
        updated_at: '2023-01-01T10:00:00Z'
    },
    {
        id: 'pp2',
        agent_id: 'a1',
        plan_name: 'תכנית פרימיום לעסקים',
        plan_number: '2005',
        plan_type: 'עסקית',
        plan_subtype: 'שנתית',
        status: 'active',
        start_date: '2022-06-15',
        end_date: '2024-12-31',
        notes: 'כולל תמיכה מורחבת.',
        last_updated_by: 'יעל שמעון',
        updated_at: '2024-05-20T11:30:00Z'
    },
    {
        id: 'pp3',
        agent_id: 'a2',
        plan_name: 'תכנית סטודנטים',
        plan_number: '3010',
        plan_type: 'פרטית',
        plan_subtype: 'סמסטריאלית',
        status: 'inactive',
        start_date: '2021-10-01',
        end_date: '2023-09-30',
        notes: 'התכנית הסתיימה.',
        last_updated_by: 'מנהל מערכת',
        updated_at: '2023-10-01T09:00:00Z'
    }
];

export {
    customers,
    agents,
    communications,
    contacts,
    bcards,
    cardTransactions,
    wallets,
    walletTransactions,
    creditCards,
    bankAccounts,
    groups,
    groupMemberships,
    documents,
    callLogs,
    preferences,
    systemUsers,
    stakeholders,
    pricingPlans,
};
