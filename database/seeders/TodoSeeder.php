<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Todo;
use Carbon\Carbon;

class TodoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $todos = [
            [
                'title' => 'Bevásárlólista elkészítése',
                'description' => 'Heti bevásárlólistát összeállítani a család részére',
                'priority' => 'medium',
                'due_date' => Carbon::today()->addDays(2),
                'completed' => false,
            ],
            [
                'title' => 'Projekt prezentáció befejezése',
                'description' => 'PowerPoint slides véglegesítése és gyakorlás',
                'priority' => 'high',
                'due_date' => Carbon::today()->addDays(1),
                'completed' => false,
            ],
            [
                'title' => 'Könyvek rendezése',
                'description' => 'Könyvespolc átrendezése ABC sorrendbe',
                'priority' => 'low',
                'due_date' => Carbon::today()->addWeek(),
                'completed' => true,
            ],
            [
                'title' => 'Fogászati vizsgálat',
                'description' => 'Évente esedékes fogászati ellenőrzés időpontfoglalás',
                'priority' => 'medium',
                'due_date' => Carbon::today()->addDays(10),
                'completed' => false,
            ],
            [
                'title' => 'Autó szerviz',
                'description' => 'Műszaki vizsga és olajcsere',
                'priority' => 'high',
                'due_date' => Carbon::today()->subDays(2),
                'completed' => false,
            ],
            [
                'title' => 'Születésnapi ajándék vásárlás',
                'description' => 'Anyukám születésnapjára ajándék kiválasztása',
                'priority' => 'medium',
                'due_date' => Carbon::today()->addDays(5),
                'completed' => false,
            ],
            [
                'title' => 'Laravel tanulás',
                'description' => 'Todo app befejezése és tesztelése',
                'priority' => 'high',
                'due_date' => Carbon::today(),
                'completed' => false,
            ],
            [
                'title' => 'Kert öntözése',
                'description' => 'Virágok és zöldségek öntözése',
                'priority' => 'low',
                'due_date' => null,
                'completed' => true,
            ],
            [
                'title' => 'Email-ek rendezése',
                'description' => 'Inbox tisztítása és fontos levelek mappába rendezése',
                'priority' => 'low',
                'due_date' => Carbon::today()->addDays(7),
                'completed' => false,
            ],
            [
                'title' => 'Edzés beiktatása',
                'description' => 'Heti 3x futás vagy edzőtermi edzés',
                'priority' => 'medium',
                'due_date' => null,
                'completed' => false,
            ],
            [
                'title' => 'Banki ügyintézés',
                'description' => 'Új bankkártya igénylése és régi lemondása',
                'priority' => 'high',
                'due_date' => Carbon::today()->addDays(3),
                'completed' => false,
            ],
            [
                'title' => 'Takarítás',
                'description' => 'Nagytakarítás a lakásban',
                'priority' => 'medium',
                'due_date' => Carbon::today()->addDays(2),
                'completed' => true,
            ],
            [
                'title' => 'Nyelvvizsga felkészülés',
                'description' => 'Angol középfokú nyelvvizsga gyakorlás',
                'priority' => 'high',
                'due_date' => Carbon::today()->addMonth(),
                'completed' => false,
            ],
            [
                'title' => 'Barátokkal találkozás',
                'description' => 'Hétvégi program szervezése a barátokkal',
                'priority' => 'low',
                'due_date' => Carbon::today()->addDays(4),
                'completed' => false,
            ],
            [
                'title' => 'Recept kipróbálása',
                'description' => 'Új olasz tészta recept elkészítése',
                'priority' => 'low',
                'due_date' => null,
                'completed' => true,
            ]
        ];

        foreach ($todos as $todoData) {
            Todo::create($todoData);
        }
    }
}
