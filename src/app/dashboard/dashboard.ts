import { Component, computed, ContentChild, ElementRef, EventEmitter, inject, input, Input, Output, signal } from '@angular/core';
import { MockInventoryService } from '../service/mock-inventory-service';
import { toSignal } from '@angular/core/rxjs-interop';

export interface InventoryItem {
  id: number,
  name: string,
  stockLevel: number,
  requestedRestock: boolean,
  restockCost: number
}

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  @ContentChild('cardHeader')headerElement!: ElementRef;
   ngAfterContentInit() {
    if (this.headerElement) {
      // 3. Directly manipulate the projected DOM element
      this.headerElement.nativeElement.style.color = 'blue';
    }
  }
  private inventoryService = inject(MockInventoryService);
  readonly maxLimit = input<number>(100);
  readonly requestedRestockAmount = signal<number>(0);

  readonly isOverLimit = computed(() => {
    return this.requestedRestockAmount() > this.maxLimit();
  })

  @Input() set singleInventory(newItem: InventoryItem) {
    if (newItem) {
      this.inventory.update(currentItems => [...currentItems, newItem])
    }
  };

  @Output() updateAmountChange = new EventEmitter<number>;

  inventoryDetails = toSignal(this.inventoryService.getInventoryDetails(), {
    initialValue: []
  })

  inventory = signal<InventoryItem[]>([
    { id: 1, name: 'Premium Coffee Beans', stockLevel: 15, requestedRestock: false, restockCost: 50 },
    { id: 2, name: 'Oat Milk 1L', stockLevel: 3, requestedRestock: true, restockCost: 50 },
    { id: 3, name: 'Paper Cups (100 pack)', stockLevel: 50, requestedRestock: false, restockCost: 50 }
  ])

  addItem(newItem: InventoryItem) {
    this.inventory.update(items => [...items, newItem])
  }

  updateItem(id: number, newStock: number) {
    this.inventory.update(items => items.map(item => item.id == id ? { ...item, stockLevel: newStock } : item))

  }

  togglestock(id: number) {
    this.inventory.update(items => items.map(item => item.id === id ? { ...item, requestedRestock: !item.requestedRestock } : item))
  }

  removeitem(id: number) {
    this.inventory.update(items => items.filter(list => list.id !== id))
  }

  restockSummary = computed(() => {
    const itemsToRestock = this.inventory().filter(item => item.requestedRestock);
    return {
      totalItems: itemsToRestock.length,
      totalCost: itemsToRestock.reduce((sum, item) => sum + item.restockCost, 0)
    }
  })
}
