<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name' => 'shahid Admin',
            'email' => 'admin@admin.com',
            'role' => 'admin',
            'password' => bcrypt('password123'),
            'email_verified_at' => now(),
        ]);

        User::create([
            'name' => 'shahid User',
            'email' => 'user@user.com',
            'role' => 'user',
            'password' => bcrypt('password123'),
            'email_verified_at' => now(),
        ]);

        User::factory()->count(20)->create([
            'role' => 'user',
        ]);
    }
}
