import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../models/product.model';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-search-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-product.component.html',
  styleUrls: ['./search-product.component.css']
})
export class SearchProductComponent implements OnInit {

  allProducts: Product[] = [];
  searchResults: Product[] = [];
  searchName: string = '';
  searchCategory: string = '';
  searched: boolean = false;
  errorMessage: string = '';

  categories: string[] = ['clothing', 'footwear', 'electronics', 'mobile'];

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: (data: Product[]) => {
        this.allProducts = data;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load products. Please try again.';
        console.error(err);
      }
    });
  }

  onSearch(): void {
    this.searched = true;
    const name = this.searchName.trim().toLowerCase();
    const category = this.searchCategory;

    this.searchResults = this.allProducts.filter(product => {
      const nameMatch = !name || product.pname.toLowerCase().includes(name);
      const categoryMatch = !category || product.category === category;
      return nameMatch && categoryMatch;
    });
  }

  onClear(): void {
    this.searchName = '';
    this.searchCategory = '';
    this.searched = false;
    this.searchResults = [];
  }
}
