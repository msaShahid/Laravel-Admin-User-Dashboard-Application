<?php

namespace App\Http\Controllers\Admin;

use Throwable;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;

class UserController extends Controller
{
    public function index(Request $request)
    {
        try{

            $users = User::orderBy('id', 'asc')->paginate(10);
            return Inertia::render('admin/users/index', [
                'users' => $users,
            ]);

        } catch (Throwable $e) {

            Log::error('Failed to load users page', [
                'message' => $e->getMessage(),
            ]);

            return redirect()->back()->with('error', 'Failed to load users page.');
        }
    }
}
