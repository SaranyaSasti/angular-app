import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Inventory {
    id: number,
    name: string,
    stockLevel: number,
    requestedRestock: boolean,
    restockCost: number
}

@Service()
export class MockInventoryService {
    getInventoryDetails(): Observable<Inventory[]> {
        return of([
            { id: 1, name: 'Premium Coffee Beans', stockLevel: 15, requestedRestock: false, restockCost: 50 },
            { id: 2, name: 'Oat Milk 1L', stockLevel: 3, requestedRestock: true, restockCost: 50 },
            { id: 3, name: 'Paper Cups (100 pack)', stockLevel: 50, requestedRestock: false, restockCost: 50 }
        ]);
    }
}
