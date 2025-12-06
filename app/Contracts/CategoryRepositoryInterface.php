<?php

namespace App\Contracts;

interface CategoryRepositoryInterface
{
    public function getAll();
    public function getTree();
    public function find($id);
    public function create(array $data);
    public function update($id, array $data);
    public function delete($id);
}
