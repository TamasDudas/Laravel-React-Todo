<?php

namespace App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class Todo extends Model
{
    protected $fillable = [
        'user_id',
        'title',
        'description',
        'priority',
        'due_date',
        'completed',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
