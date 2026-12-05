import { Component, CUSTOM_ELEMENTS_SCHEMA, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

type Product = {
  id: number; name: string; category: string; price: number; image: string;
  tag?: string; color: string; description: string; dimensions: string;
  model: string; poster: string; ar: boolean;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly categories = ['All pieces', 'Sofas', 'Chairs', 'Lighting', 'Decor'];
  // The sample GLB is a real downloadable 3D model hosted by the model-viewer project.
  // Replace model/poster with your own licensed GLB/USDZ assets for production products.
  readonly products: Product[] = [
    {
      id: 1, name: 'Astra Lounge Chair', category: 'Chairs', price: 489,
      image: 'https://images.unsplash.com/photo-1567538118868-9c5e6e4e3f7b?auto=format&fit=crop&w=900&q=85',
      tag: 'AR READY', color: 'Warm sand',
      description: 'A sculptural lounge chair with a soft curved silhouette, designed to bring calm character to modern spaces.',
      dimensions: '78 × 82 × 76 cm',
      model: '/assets/models/vistra-chair.glb',
      poster: '/assets/models/vistra-chair-poster.png',
      ar: true
    },
    {
      id: 2, name: 'Forma Modular Sofa', category: 'Sofas', price: 1890,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85',
      color: 'Moss green', description: 'A generous modular sofa with clean lines and a relaxed, inviting profile.',
      dimensions: '220 × 95 × 78 cm',
      model: '/assets/models/vistra-chair.glb',
      poster: '/assets/models/vistra-chair-poster.png', ar: true
    },
    {
      id: 3, name: 'Halo Pendant Light', category: 'Lighting', price: 229,
      image: 'https://images.unsplash.com/photo-1508253578933-20b529302151?auto=format&fit=crop&w=900&q=85',
      color: 'Matte black', description: 'A minimal pendant light that creates a warm focal point above dining and living areas.',
      dimensions: '42 × 42 × 28 cm',
      model: '/assets/models/vistra-chair.glb',
      poster: '/assets/models/vistra-chair-poster.png', ar: true
    },
    {
      id: 4, name: 'Sculpt Side Table', category: 'Decor', price: 315,
      image: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=85',
      color: 'Natural oak', description: 'A compact statement side table with tactile materials and a timeless profile.',
      dimensions: '45 × 45 × 52 cm',
      model: '/assets/models/vistra-chair.glb',
      poster: '/assets/models/vistra-chair-poster.png', ar: true
    },
    {
      id: 5, name: 'Arc Dining Chair', category: 'Chairs', price: 359,
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85',
      color: 'Ivory', description: 'An understated dining chair that balances everyday comfort with a refined silhouette.',
      dimensions: '52 × 54 × 79 cm',
      model: '/assets/models/vistra-chair.glb',
      poster: '/assets/models/vistra-chair-poster.png', ar: true
    },
    {
      id: 6, name: 'Cloud Three-Seater', category: 'Sofas', price: 2190,
      image: 'https://images.unsplash.com/photo-1550254478-17a7d6c56161?auto=format&fit=crop&w=900&q=85',
      color: 'Cloud grey', description: 'Soft proportions and deep seating make this sofa a relaxed centrepiece.',
      dimensions: '238 × 102 × 80 cm',
      model: '/assets/models/vistra-chair.glb',
      poster: '/assets/models/vistra-chair-poster.png', ar: true
    }
  ];

  activeCategory = signal('All pieces');
  searchTerm = signal('');
  selectedProduct = signal<Product | null>(null);
  cartCount = signal(0);
  toastMessage = signal('');
  arProduct = signal<Product | null>(null);
  arStatus = signal('Preparing your AR experience…');
  cameraPermissionHint = signal('On iPhone, this opens Apple AR Quick Look. Tap “View in your space” to use your camera and place the chair.');

  filteredProducts = computed(() => {
    const category = this.activeCategory();
    const term = this.searchTerm().trim().toLowerCase();
    return this.products.filter(p =>
      (category === 'All pieces' || p.category === category) &&
      (!term || p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term))
    );
  });

  selectCategory(category: string) { this.activeCategory.set(category); }
  openProduct(product: Product) { this.selectedProduct.set(product); }
  closeProduct() { this.selectedProduct.set(null); }
  addToBag(product: Product) {
    this.cartCount.update(n => n + 1);
    this.notify(`${product.name} added to your bag`);
  }
  startAR(product: Product) {
    this.selectedProduct.set(null);
    this.arProduct.set(product);
    this.arStatus.set('Loading 3D model…');
    document.body.classList.add('ar-open');
  }
  closeAR() {
    this.arProduct.set(null);
    document.body.classList.remove('ar-open');
  }
  onModelLoad() { this.arStatus.set('3D model loaded. Tap “View in your space” to open AR.'); }
  onModelError(event?: Event) {
    console.error('VISTRA 3D model failed to load:', event);
    this.arStatus.set('Could not load the local 3D model. Close the preview and reopen it, or check that the latest site build is deployed.');
  }
  notify(message: string) {
    this.toastMessage.set(message);
    window.setTimeout(() => this.toastMessage.set(''), 2800);
  }
  onSearch(event: Event) { this.searchTerm.set((event.target as HTMLInputElement).value); }
}