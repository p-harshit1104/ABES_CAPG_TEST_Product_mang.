import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { Product } from '../models/product.model';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  const mockProducts: Product[] = [
    { pid: 1001, pname: 'peter england Jacket', price: 4500.2345, category: 'clothing' },
    { pid: 1002, pname: 'nike cutshoe', price: 5000.2345, category: 'footwear' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all products from assets/db.json', () => {
    service.getAllProducts().subscribe(products => {
      expect(products.length).toBe(2);
      expect(products[0].pname).toBe('peter england Jacket');
    });

    const req = httpMock.expectOne('assets/db.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);
  });
});
