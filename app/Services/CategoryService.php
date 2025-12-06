<?php

namespace App\Services;

use App\Contracts\CategoryRepositoryInterface;

class CategoryService
{
    public function __construct(
        private CategoryRepositoryInterface $categoryRepository
    ) {}

    public function getTree()
    {
        return $this->categoryRepository->getTree();
    }

    public function all()
    {
        return $this->categoryRepository->getAll();
    }

    public function getById(int $id)
    {
        return $this->categoryRepository->find($id);
    }

    public function store(array $data)
    {
        return $this->categoryRepository->create($data);
    }

    public function update(int $id, array $data)
    {
        return $this->categoryRepository->update($id, $data);
    }

    public function delete(int $id)
    {
        return $this->categoryRepository->delete($id);
    }
}
