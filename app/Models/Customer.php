<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    use HasFactory;

    protected $table = "customers";

    protected $fillable = [
        'name', 'address', 'telp', 'store_id'
    ];

    public $timestamps = false;

    public function store()
    {
        return $this->belongsTo(Store::class);
    }
}
