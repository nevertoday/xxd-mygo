package main

import (
	"image/png"
	"os"
	"path/filepath"
	"testing"
	"time"

	"github.com/egoist/mygo/ui"
)

var today = time.Date(2026, 12, 9, 10, 0, 0, 0, time.Local)

func fixed() time.Time { return today }

func TestDue(t *testing.T) {
	for _, c := range []struct {
		every, ago int
		want       string
	}{
		{3, 3, "今天该浇"},
		{7, 2, "还有 5 天"},
		{3, 5, "晚了 2 天"},
	} {
		p := plant{Every: c.every, Last: today.AddDate(0, 0, -c.ago)}
		if got := status(due(today, p)); got != c.want {
			t.Errorf("every %d, watered %d days ago: %q, want %q", c.every, c.ago, got, c.want)
		}
	}
}

// The view runs without a window: the test types, clicks and reads it as a
// user would.
func TestAddAndWater(t *testing.T) {
	path := filepath.Join(t.TempDir(), "plants.json")
	a := newApp([]plant{{1, "薄荷", 3, today.AddDate(0, 0, -3)}}, path, fixed)
	tt := ui.NewTester(a.view, 480, 520)
	if !tt.HasText("今天该浇") {
		t.Fatalf("texts %q at start", tt.Texts())
	}
	if err := tt.Click("浇了 薄荷"); err != nil {
		t.Fatal(err)
	}
	if tt.HasText("今天该浇") || !tt.HasText("还有 3 天") {
		t.Fatalf("texts %q after watering", tt.Texts())
	}
	if err := tt.Click("哪盆花"); err != nil {
		t.Fatal(err)
	}
	tt.Type("绿萝")
	if err := tt.Click("添加"); err != nil {
		t.Fatal(err)
	}
	if !tt.HasText("绿萝") || !tt.HasText("每 7 天浇一次") {
		t.Fatalf("texts %q after adding", tt.Texts())
	}
	if got := load(path); len(got) != 2 {
		t.Fatalf("saved %v", got)
	}
	if u := tt.Untracked(); len(u) > 0 {
		t.Errorf("signals read once, outside any binding, at %v", u)
	}
}

// With SHOTS set, writes pictures of the window as the tester draws it, in
// the light and the dark appearance.
func TestShots(t *testing.T) {
	dir := os.Getenv("SHOTS")
	if dir == "" {
		t.Skip("SHOTS not set")
	}
	a := newApp([]plant{
		{1, "薄荷", 3, today.AddDate(0, 0, -3)},
		{2, "绿萝", 7, today.AddDate(0, 0, -5)},
		{3, "多肉", 14, today.AddDate(0, 0, -4)},
		{4, "吊兰", 5, today.AddDate(0, 0, -6)},
	}, "", fixed)
	tt := ui.NewTester(a.view, 480, 400)
	tt.SetScale(2)
	for _, shot := range []struct {
		name string
		dark bool
	}{{"light.png", false}, {"dark.png", true}} {
		tt.SetDark(shot.dark)
		tt.Frame()
		f, err := os.Create(filepath.Join(dir, shot.name))
		if err != nil {
			t.Fatal(err)
		}
		if err := png.Encode(f, tt.Image()); err != nil {
			t.Fatal(err)
		}
		f.Close()
	}
}
