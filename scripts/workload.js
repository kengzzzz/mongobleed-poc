import { MongoClient } from 'mongodb';

const uri = 'mongodb://mongoadmin:secret@localhost:27017/admin';

function generateRandomUpdate(collectionName) {
    const services = ['stripe', 'aws', 'openai', 'github', 'sendgrid'];
    const users = [
        { username: "john.admin", email: "john.admin@company.com" },
        { username: "sarah.devops", email: "sarah.devops@company.com" },
        { username: "mike.developer", email: "mike.developer@company.com" }
    ];

    const randomService = services[Math.floor(Math.random() * services.length)];
    const randomUser = users[Math.floor(Math.random() * users.length)];

    let update;
    switch (collectionName) {
        case 'api_keys':
            update = {
                $set: {
                    service: randomService,
                    api_key: `sk_test_FAKE_KEY_FOR_TESTING_NOT_REAL_${Math.random().toString(36).substring(2, 15)}`,
                    secret_key: `whsec_${Math.random().toString(36).substring(2, 15)}`,
                    created_at: new Date()
                }
            };
            break;
        case 'internal_users':
            update = {
                $set: {
                    ...randomUser,
                    password_hash: "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.GQHqX6E3H9pLZi",
                    password_plain: "JohnAdmin2024!",
                    role: "superadmin",
                    mfa_secret: "JBSWY3DPEHPK3PXP",
                    api_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJqb2huLmFkbWluIiwiaWF0IjoxNjE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
                }
            };
            break;
        case 'profiles':
            update = {
                $set: {
                    full_name: `${randomUser.username.split('.')[0]} Johnson`,
                    email: randomUser.email,
                    phone: "+1-555-" + Math.floor(Math.random() * 9999),
                    ssn: "123-45-" + Math.floor(Math.random() * 8999) + 1,
                    date_of_birth: new Date(),
                    address: {
                        street: `${Math.floor(Math.random() * 999)} Main Street`,
                        city: "New York",
                        state: "NY",
                        zip: "10001",
                        country: "USA"
                    },
                    credit_card: {
                        number: Math.floor(Math.random() * 9999999999999999) + 4532015112830366,
                        expiry: `12/${Math.floor(Math.random() * 99) + 27}`,
                        cvv: Math.floor(Math.random() * 999) + 100,
                        type: "Visa"
                    },
                    bank_account: {
                        routing: `0${Math.floor(Math.random() * 899999999) + 100000000}`,
                        account: Math.floor(Math.random() * 9999999999999999) + 123456789012
                    }
                }
            };
            break;
        case 'transactions':
            update = {
                $set: {
                    amount: Math.floor(Math.random() * 1000000 + 1000),
                    status: ["completed", "pending", "failed"][Math.floor(Math.random() * 3)],
                    timestamp: new Date()
                }
            };
            break;
        case 'encryption_keys':
            update = {
                $set: {
                    key_material: Math.random().toString(36),
                    created_at: new Date(),
                    purpose: ["database_encryption", "jwt_signing", "backup_encryption"][Math.floor(Math.random() * 3)]
                }
            };
            break;
        default:
            update = {};
    }
    return update;
}

async function updateRandomDocument(collectionName) {
    const client = new MongoClient(uri);
    try {
        await client.connect();

        const dbMap = {
            'api_keys': 'secretdb',
            'internal_users': 'secretdb',
            'profiles': 'customers',
            'transactions': 'customers',
            'encryption_keys': 'secretdb'
        };

        const dbName = dbMap[collectionName];
        if (!dbName) {
            console.error(`Database for collection ${collectionName} is not defined.`);
            return;
        }

        const db = client.db(dbName);
        const collection = db.collection(collectionName);

        const filter = {};
        const updateDoc = generateRandomUpdate(collectionName);

        const result = await collection.updateOne(filter, updateDoc);
        if (result.matchedCount) {
            console.log(`Updated data in ${collectionName} of database ${dbName}:`, updateDoc);
        } else {
            console.log(`No document found to update in ${collectionName} of database ${dbName}.`);
        }
    } catch (err) {
        console.error(err.stack);
    } finally {
        await client.close();
    }
}

setInterval(async () => {
    const collections = ['api_keys', 'internal_users', 'profiles', 'transactions', 'encryption_keys'];
    for (const collection of collections) {
        await updateRandomDocument(collection);
    }
}, 1000);

console.log("Continuous data updating started...");