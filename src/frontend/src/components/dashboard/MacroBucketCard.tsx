export function MacroBucketCard() {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Macro Targets</h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Protein</span>
          <span className="font-medium text-gray-900">150g</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Carbs</span>
          <span className="font-medium text-gray-900">225g</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Fats</span>
          <span className="font-medium text-gray-900">70g</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Meal Size Range</span>
          <span className="font-medium text-gray-900">450-550g</span>
        </div>
      </div>
    </div>
  );
}
