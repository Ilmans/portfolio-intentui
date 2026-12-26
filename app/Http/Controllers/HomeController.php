<?php

namespace App\Http\Controllers;

use App\Models\User;

class HomeController extends Controller
{
    public function __invoke()
    {
        $owner = User::query()->first();

        return inertia('home/page', [
            'profilePhotoUrl' => $owner?->profile_photo_url ?? '/myphoto.jpeg',
        ]);
    }
}
