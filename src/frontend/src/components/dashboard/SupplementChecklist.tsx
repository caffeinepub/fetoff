import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export function SupplementChecklist() {
  const [checked, setChecked] = useState({
    multivitamin: false,
    omega3: false,
  });

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Supplements</h3>
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Checkbox
            id="multivitamin"
            checked={checked.multivitamin}
            onCheckedChange={(c) => setChecked({ ...checked, multivitamin: !!c })}
          />
          <Label htmlFor="multivitamin" className="text-sm cursor-pointer">
            Multivitamin after lunch
          </Label>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox
            id="omega3"
            checked={checked.omega3}
            onCheckedChange={(c) => setChecked({ ...checked, omega3: !!c })}
          />
          <Label htmlFor="omega3" className="text-sm cursor-pointer">
            Omega-3 with dinner
          </Label>
        </div>
      </div>
    </div>
  );
}
