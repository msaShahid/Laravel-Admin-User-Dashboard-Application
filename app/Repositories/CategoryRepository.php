<?php

namespace App\Repositories;

use App\Contracts\CategoryRepositoryInterface;
use App\Models\Category;

class CategoryRepository implements CategoryRepositoryInterface
{
    public function getAll()
    {
        return Category::orderBy('name')->get();
    }

    public function getTree()
    {
        return Category::whereNull('parent_id')
            ->with(['childrenRecursive' => function ($query) {
                $query->whereNull('deleted_at');
            }])
            ->get();
    }

    public function find($id)
    {
        return Category::whereNull('deleted_at')->findOrFail($id);
    }

    public function create(array $data)
    {
        return Category::create($data);
    }

    public function update($id, array $data)
    {
        $cat = $this->find($id);
        $cat->update($data);
        return $cat;
    }

    public function delete($id)
    {
        $category = $this->find($id);
        if ($category->children()->whereNull('deleted_at')->count() > 0) {
            throw new \Exception('Cannot delete category with children');
        }
        return $category->forceDelete();
    }
}
