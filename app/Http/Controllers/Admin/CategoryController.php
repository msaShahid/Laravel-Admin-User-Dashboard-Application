<?php

namespace App\Http\Controllers\Admin;

use Throwable;
use Inertia\Inertia;
use App\Models\Category;
use Illuminate\Http\Request;
use App\Services\CategoryService;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use App\Http\Requests\Category\StoreCategoryRequest;
use App\Http\Requests\Category\UpdateCategoryRequest;

class CategoryController extends Controller
{
    public function __construct(
        private CategoryService $service
    ){}


    public function index(Request $request)
    {
        $tree = $this->service->getTree();
        return Inertia::render('admin/categories/index', [
            'categories' => $this->service->all(),       
            'tree' => $tree,
        ]);
        
    }

    public function create()
    {
        return Inertia::render('admin/categories/form', [
            'categories' => $this->service->all(),
            'isEdit' => false,
            'isView' => false,
        ]);

    }

    public function show(Category $category)
    {
        return Inertia::render('admin/categories/form', [
            'category' => $category,
            'isView'   => true,
            'isEdit'   => false,
        ]);
    }

    public function edit(Category $category)
    {
        return Inertia::render('admin/categories/form', [
            'category'   => $category,
            'categories' => $this->service->all(),
            'isEdit'     => true,
            'isView'     => false,
        ]);
    }

    public function store(StoreCategoryRequest $request)
    {
        $this->service->store($request->validated());

        return redirect()->route('categories.index')->with('success', 'Category created successfully.');
    }

    public function update(UpdateCategoryRequest $request, Category $category)
    {
        $this->service->update($category->id, $request->validated());

        return redirect()->route('categories.index')->with('success', 'Category updated successfully.');
    }

    public function destroy(Category $category)
    {
        if ($category->childrenRecursive()->count() > 0) {
            return back()->with('error', 'Cannot delete category with subcategories.');
        }

        $this->service->delete($category->id);

        return redirect()->route('categories.index')->with('success', 'Category deleted successfully.');
    }



}
