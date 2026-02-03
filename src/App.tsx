import { useState, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Layout } from './components/Layout';
import { SummaryCard } from './components/SummaryCard';
import { CoffeeForm } from './components/CoffeeForm';
import { InventoryList } from './components/InventoryList';
import { calculateInventory, type CoffeeBag } from './utils/calculator';

function App() {
  const [dailyUsage, setDailyUsage] = useState<number>(20);
  const [bags, setBags] = useState<CoffeeBag[]>([]);

  const { totalDays, bagSchedule } = useMemo(() => {
    return calculateInventory(dailyUsage, bags);
  }, [dailyUsage, bags]);

  const totalBeans = useMemo(() => {
    return bags.reduce((sum, bag) => sum + bag.weight, 0);
  }, [bags]);

  const handleAddBag = (weight: number, name: string) => {
    const newBag: CoffeeBag = {
      id: uuidv4(),
      weight,
      name,
    };
    setBags([...bags, newBag]);
  };

  const handleRemoveBag = (id: string) => {
    setBags(bags.filter(bag => bag.id !== id));
  };

  return (
    <Layout>
      <SummaryCard totalDays={totalDays} totalBeans={totalBeans} />

      <CoffeeForm
        dailyUsage={dailyUsage}
        onUpdateUsage={setDailyUsage}
        onAddBag={handleAddBag}
      />

      <InventoryList
        bags={bags}
        schedule={bagSchedule}
        onRemoveBag={handleRemoveBag}
      />
    </Layout>
  );
}

export default App;
