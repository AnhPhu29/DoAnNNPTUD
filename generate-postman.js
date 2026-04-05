const fs = require('fs');

const createAuthItems = () => {
    const baseUrl = 'http://localhost:3000/api/v1/auth';
    const path = ['api', 'v1', 'auth'];
    return [
        {
            name: 'Login',
            request: {
                method: 'POST',
                header: [{ key: 'Content-Type', value: 'application/json' }],
                body: { mode: 'raw', raw: JSON.stringify({ username: 'admin', password: '123' }, null, 4) },
                url: { raw: baseUrl + '/login', protocol: 'http', host: ['localhost'], port: '3000', path: [...path, 'login'] }
            }
        },
        {
            name: 'Register',
            request: {
                method: 'POST',
                header: [{ key: 'Content-Type', value: 'application/json' }],
                body: { mode: 'raw', raw: JSON.stringify({ username: 'newuser', password: '123', email: 'test@gmail.com' }, null, 4) },
                url: { raw: baseUrl + '/register', protocol: 'http', host: ['localhost'], port: '3000', path: [...path, 'register'] }
            }
        },
        {
            name: 'Get Me (Auth Check)',
            request: {
                method: 'GET',
                header: [],
                url: { raw: baseUrl + '/me', protocol: 'http', host: ['localhost'], port: '3000', path: [...path, 'me'] }
            }
        },
        {
            name: 'Logout',
            request: {
                method: 'POST',
                header: [],
                url: { raw: baseUrl + '/logout', protocol: 'http', host: ['localhost'], port: '3000', path: [...path, 'logout'] }
            }
        }
    ];
};

const getPayloadForModel = (model) => {
    switch (model) {
        case 'users': return { username: "NguyenVanA", password: "password123", email: "nva@gmail.com" };
        case 'categories': return { name: "Nước hoa Nam", description: "Hương thơm quyến rũ dành cho nam giới" };
        case 'products': return { title: "Dior Sauvage", sku: "SKU-DIOR-001", slug: "dior-sauvage", price: 2500000, description: "Mùi hương nam tính vô cùng gợi cảm", category: "ID_DANH_MUC" };
        case 'roles': return { name: "ADMIN", description: "Quản trị viên tối cao" };
        case 'carts': return { user: "ID_USER", items: [{ product: "ID_PRODUCT", quantity: 2 }] };
        case 'message': return { sender: "ID_NGUOI_GUI", receiver: "ID_NGUOI_NHAN", content: "Xin chào, shop còn hàng không?" };
        case 'orders': return { user: "ID_USER", items: [{ product: "ID_PRODUCT", quantity: 1, price: 500000 }], totalAmount: 500000, shippingAddress: "123 Đường Trần Phú, Quận 5" };
        case 'reviews': return { product: "ID_PRODUCT", user: "ID_USER", rating: 5, comment: "Nước hoa lưu hương siêu lâu!" };
        case 'coupons': return { code: "GIAM10K", discountType: "fixed", discountValue: 10000, minPurchase: 100000, expirationDate: "2026-12-31T23:59:59.000Z" };
        case 'reservations': return { user: "ID_USER", items: [{ product: "ID_PRODUCT", price: 500000, quantity: 1, subtotal: 500000 }], amount: 500000, expiredIn: "2026-12-31T23:59:59.000Z" };
        case 'payments': return { user: "ID_USER", methods: "cod", status: "pending", transactionID: "TXN12345" };
        case 'inventories': return { product: "ID_PRODUCT", stock: 150 };
        default: return { dummy: "data" };
    }
};

const getCrudItems = (model) => {
    const baseUrl = 'http://localhost:3000/api/v1/' + model;
    const path = ['api', 'v1', model];
    const capitalized = model.charAt(0).toUpperCase() + model.slice(1);
    const payloadFields = getPayloadForModel(model);
    
    return [
        {
            name: 'Get All ' + capitalized,
            request: {
                method: 'GET',
                header: [],
                url: { raw: baseUrl, protocol: 'http', host: ['localhost'], port: '3000', path }
            }
        },
        {
            name: 'Create ' + capitalized,
            request: {
                method: 'POST',
                header: [{ key: 'Content-Type', value: 'application/json' }],
                body: { mode: 'raw', raw: JSON.stringify(payloadFields, null, 4) },
                url: { raw: baseUrl, protocol: 'http', host: ['localhost'], port: '3000', path }
            }
        },
        {
            name: 'Update ' + capitalized,
            request: {
                method: 'PUT',
                header: [{ key: 'Content-Type', value: 'application/json' }],
                body: { mode: 'raw', raw: JSON.stringify(payloadFields, null, 4) },
                url: { raw: baseUrl + '/:id', protocol: 'http', host: ['localhost'], port: '3000', path: [...path, ':id'], variable: [{ key: 'id', value: 'YOUR_ID_HERE' }] }
            }
        },
        {
            name: 'Delete ' + capitalized,
            request: {
                method: 'DELETE',
                header: [],
                url: { raw: baseUrl + '/:id', protocol: 'http', host: ['localhost'], port: '3000', path: [...path, ':id'], variable: [{ key: 'id', value: 'YOUR_ID_HERE' }] }
            }
        }
    ];
};

const models = [
  'users', 'categories', 'products', 'roles', 'carts', 
  'message', 'orders', 'reviews', 'coupons', 'reservations', 
  'payments', 'inventories'
];

const collectionItems = [
    {
        name: 'Auth',
        item: createAuthItems()
    },
    ...models.map(model => ({
        name: model.charAt(0).toUpperCase() + model.slice(1),
        item: getCrudItems(model)
    }))
];

const collection = {
    info: {
        name: 'NNPTUD-S3 API Backend Complete',
        schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'
    },
    item: collectionItems
};

fs.writeFileSync('d:/NNPTUD-S3-20260331/NNPTUD_S3_Postman_Collection.json', JSON.stringify(collection, null, 2));
console.log('Done mapping JSON fields!');
