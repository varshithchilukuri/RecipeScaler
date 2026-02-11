import Header from './components/layout/Header'
import TabBar from './components/layout/TabBar'
import RecipeList from './components/recipe/RecipeList'
import RecipeInput from './components/recipe/RecipeInput'
import RecipeDetail from './components/recipe/RecipeDetail'
import ShoppingList from './components/shopping/ShoppingList'
import WeeklyCalendar from './components/mealplan/WeeklyCalendar'
import PrintView from './components/print/PrintView'
import useUiStore from './stores/uiStore'

function App() {
  const activeTab = useUiStore(s => s.activeTab)

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />
      <TabBar />
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'recipes' && <RecipesView />}
        {activeTab === 'mealplan' && <WeeklyCalendar />}
        {activeTab === 'shopping' && <ShoppingList />}
        {activeTab === 'print' && <PrintView />}
      </main>
    </div>
  )
}

function RecipesView() {
  const showAddRecipe = useUiStore(s => s.showAddRecipe)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <RecipeList />
      </div>
      <div className="lg:col-span-2">
        {showAddRecipe ? <RecipeInput /> : <RecipeDetail />}
      </div>
    </div>
  )
}

export default App
