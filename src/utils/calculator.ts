import { addDays } from 'date-fns';

export interface CoffeeBag {
    id: string;
    name: string;
    weight: number;
}

export interface BagSchedule {
    id: string;
    openDate: Date;
    daysLasting: number;
}

export interface InventoryResult {
    totalDays: number;
    bagSchedule: BagSchedule[];
}

export const calculateInventory = (
    dailyUsage: number,
    bags: CoffeeBag[]
): InventoryResult => {
    if (dailyUsage <= 0 || bags.length === 0) {
        return { totalDays: 0, bagSchedule: [] };
    }

    let currentOffset = 0;
    const bagSchedule: BagSchedule[] = [];

    bags.forEach((bag) => {
        const daysLasting = bag.weight / dailyUsage;
        const openDate = addDays(new Date(), Math.floor(currentOffset));

        bagSchedule.push({
            id: bag.id,
            openDate,
            daysLasting
        });

        currentOffset += daysLasting;
    });

    return {
        totalDays: Math.floor(currentOffset),
        bagSchedule
    };
};
