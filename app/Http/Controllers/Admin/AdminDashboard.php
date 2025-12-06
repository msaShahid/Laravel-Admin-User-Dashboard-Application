<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\CategoryService;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboard extends Controller
{

    public function __construct(
      private CategoryService $categoryService
    )
    {}

    public function __invoke(): Response
    {
        $stats = [
            'totalUsers' => User::count(),
            'totalCategories' => $this->categoryService->all()->count(),
        ];

        $categoriesTree = $this->categoryService->getTree();

        return Inertia::render('admin/dashboard', [
            'stats' => $stats,
            'categoriesTree' => $categoriesTree,
        ]);
    }

    public function viewUserDashboard(User $user): Response
    {
        return Inertia::render('dashboard', [
            'user' => $user,
            'isAdminViewing' => true,   
        ]);
    }
}
