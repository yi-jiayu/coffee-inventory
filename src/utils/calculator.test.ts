import { describe, it, expect, beforeAll, vi } from 'vitest';
import { calculateInventory, type CoffeeBag } from './calculator';

describe('calculateInventory', () => {
    beforeAll(() => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2023, 0, 1)); // Jan 1 2023
    });

    it('returns empty result for invalid input', () => {
        expect(calculateInventory(0, [])).toEqual({ totalDays: 0, bagSchedule: [] });
    });

    it('calculates single bag duration correctly', () => {
        const dailyUsage = 20;
        const bags: CoffeeBag[] = [{ id: '1', name: 'Test Bag', weight: 100 }];

        const result = calculateInventory(dailyUsage, bags);

        expect(result.totalDays).toBe(5);
        expect(result.bagSchedule[0].daysLasting).toBe(5);
        expect(result.bagSchedule[0].openDate).toEqual(new Date(2023, 0, 1));
    });
});
