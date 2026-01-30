const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../app');
const TestHelpers = require('./testHelpers');

chai.use(chaiHttp);
const expect = chai.expect;

describe('Inventory API', () => {
    beforeEach(() => {
        TestHelpers.resetDatabase();
    });

    describe('POST /inventorys', () => {
        it('should return validation error when productSku pattern is invalid', (done) => {
            const invalidData = TestHelpers.generateInvalidSkuData();
            
            chai.request(app)
                .post('/inventorys')
                .send(invalidData)
                .end((err, res) => {
                    expect(res).to.have.status(400);
                    expect(res.body).to.have.property('error', 'Validation failed');
                    expect(res.body).to.have.property('errors').that.is.an('array');
                    expect(res.body.errors).to.include('productSku must match pattern ^SM-[A-Z0-9]{3,17}$');
                    done();
                });
        });

        it('should return validation error when availableStock exceeds maximum', (done) => {
            const invalidData = TestHelpers.generateOutOfRangeStockData();
            
            chai.request(app)
                .post('/inventorys')
                .send(invalidData)
                .end((err, res) => {
                    expect(res).to.have.status(400);
                    expect(res.body).to.have.property('error', 'Validation failed');
                    expect(res.body).to.have.property('errors').that.is.an('array');
                    expect(res.body.errors).to.include('availableStock must be between 0 and 10000');
                    done();
                });
        });

        it('should return validation error when warehouseLocation is invalid', (done) => {
            const invalidData = TestHelpers.generateInvalidWarehouseData();
            
            chai.request(app)
                .post('/inventorys')
                .send(invalidData)
                .end((err, res) => {
                    expect(res).to.have.status(400);
                    expect(res.body).to.have.property('error', 'Validation failed');
                    expect(res.body).to.have.property('errors').that.is.an('array');
                    expect(res.body.errors).to.include('warehouseLocation must be one of: north-dc, south-dc, east-dc, west-dc, central-hub');
                    done();
                });
        });

        it('should return validation error when required fields are missing', (done) => {
            const invalidData = TestHelpers.generateMissingRequiredFieldsData();
            
            chai.request(app)
                .post('/inventorys')
                .send(invalidData)
                .end((err, res) => {
                    expect(res).to.have.status(400);
                    expect(res.body).to.have.property('error', 'Validation failed');
                    expect(res.body).to.have.property('errors').that.is.an('array');
                    expect(res.body.errors).to.include('productSku is required');
                    expect(res.body.errors).to.include('availableStock is required');
                    done();
                });
        });

        it('should return validation error when duplicate productSku is used', (done) => {
            const validData = TestHelpers.generateValidInventoryData();
            
            chai.request(app)
                .post('/inventorys')
                .send(validData)
                .end((err, res) => {
                    expect(res).to.have.status(201);
                    
                    chai.request(app)
                        .post('/inventorys')
                        .send(validData)
                        .end((err, res) => {
                            expect(res).to.have.status(400);
                            expect(res.body).to.have.property('error', 'Validation failed');
                            expect(res.body).to.have.property('errors').that.is.an('array');
                            expect(res.body.errors).to.include('Product SKU already exists');
                            done();
                        });
                });
        });
    });

    describe('GET /inventorys/:id', () => {
        it('should return not found when inventory does not exist', (done) => {
            chai.request(app)
                .get('/inventorys/999')
                .end((err, res) => {
                    expect(res).to.have.status(404);
                    expect(res.body).to.have.property('error', 'Resource not found');
                    done();
                });
        });

        it('should return not found when id is not a valid integer', (done) => {
            chai.request(app)
                .get('/inventorys/invalid-id')
                .end((err, res) => {
                    expect(res).to.have.status(404);
                    expect(res.body).to.have.property('error', 'Resource not found');
                    done();
                });
        });
    });

    describe('PUT /inventorys/:id', () => {
        it('should handle edge case with zero stock values', (done) => {
            const inventory = TestHelpers.createTestInventory();
            const updateData = {
                availableStock: 0,
                reservedStock: 0
            };
            
            chai.request(app)
                .put(`/inventorys/${inventory.id}`)
                .send(updateData)
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body).to.have.property('data');
                    expect(res.body.data.availableStock).to.equal(0);
                    expect(res.body.data.reservedStock).to.equal(0);
                    done();
                });
        });

        it('should handle edge case with maximum allowed values', (done) => {
            const inventory = TestHelpers.createTestInventory();
            const updateData = {
                availableStock: 10000,
                reservedStock: 5000,
                reorderThreshold: 500,
                unitCostCents: 999999999
            };
            
            chai.request(app)
                .put(`/inventorys/${inventory.id}`)
                .send(updateData)
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body).to.have.property('data');
                    expect(res.body.data.availableStock).to.equal(10000);
                    expect(res.body.data.reservedStock).to.equal(5000);
                    expect(res.body.data.reorderThreshold).to.equal(500);
                    expect(res.body.data.unitCostCents).to.equal(999999999);
                    done();
                });
        });
    });

    describe('DELETE /inventorys/:id', () => {
        it('should successfully delete existing inventory', (done) => {
            const inventory = TestHelpers.createTestInventory();
            
            chai.request(app)
                .delete(`/inventorys/${inventory.id}`)
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body).to.have.property('message', 'Deleted successfully');
                    done();
                });
        });
    });

    describe('GET /inventorys', () => {
        it('should return empty array when no inventory items exist', (done) => {
            chai.request(app)
                .get('/inventorys')
                .end((err, res) => {
                    expect(res).to.have.status(200);
                    expect(res.body).to.have.property('data').that.is.an('array');
                    expect(res.body.data).to.have.length(0);
                    done();
                });
        });
    });
});