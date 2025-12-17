<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Store extends Model
{
    use HasFactory;

    protected $table = "stores";

    protected $fillable = [
        'name', 'address', 'user_id',
    ];

    public $timestamps = false;

    public function user()
    {
        return $this->belongsTo(Cashier::class);
    }

    public function asset()
    {
        return $this->hasOne(Bank::class);
    }
}
