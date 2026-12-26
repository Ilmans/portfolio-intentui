<?php

use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

test('articles can be created with validated portfolio content', function () {
    $user = User::factory()->create();
    $topicId = DB::table('topics')->insertGetId(['name' => 'Development']);
    $content = str_repeat('Portfolio article content. ', 5);

    $response = $this
        ->actingAs($user)
        ->post('/admin/articles', [
            'title' => 'A useful portfolio article',
            'teaser' => 'A short introduction.',
            'topic' => $topicId,
            'content' => $content,
            'status' => 'published',
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect('/admin/articles');

    $this->assertDatabaseHas('articles', [
        'title' => 'A useful portfolio article',
        'topic_id' => $topicId,
        'status' => 'published',
    ]);
});

test('books can be created without an external URL', function () {
    Storage::fake('public');
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->post('/admin/books', [
            'title' => 'A portfolio book',
            'about' => 'A short description of this book.',
            'cover_url' => UploadedFile::fake()->image('cover.jpg'),
            'pages' => 120,
            'status' => 'draft',
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect('/admin/books');

    $this->assertDatabaseHas('books', [
        'title' => 'A portfolio book',
        'url' => null,
        'pages' => 120,
        'status' => 'draft',
    ]);
});
