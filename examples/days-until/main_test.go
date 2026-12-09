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

func TestLeft(t *testing.T) {
	for _, c := range []struct {
		d    time.Time
		want string
	}{
		{today, "就是今天"},
		{today.AddDate(0, 0, 16), "还有 16 天"},
		{today.AddDate(0, 0, -3), "已过 3 天"},
	} {
		if got := left(today, c.d); got != c.want {
			t.Errorf("left(%s) = %q, want %q", c.d.Format("2006-01-02"), got, c.want)
		}
	}
}

// The view runs without a window: the test types, clicks and reads it as a
// user would, and checks that the days are saved and come back.
func TestAddSaveRemove(t *testing.T) {
	path := filepath.Join(t.TempDir(), "days.json")
	a := newApp(nil, path, fixed)
	tt := ui.NewTester(a.view, 480, 520)
	if err := tt.Click("事情"); err != nil {
		t.Fatal(err)
	}
	tt.Type("交报告")
	a.date.Set(today.AddDate(0, 0, 16))
	if err := tt.Click("添加"); err != nil {
		t.Fatal(err)
	}
	if !tt.HasText("交报告") || !tt.HasText("还有 16 天") {
		t.Fatalf("texts %q after adding", tt.Texts())
	}
	if got := load(path); len(got) != 1 || got[0].Name != "交报告" {
		t.Fatalf("saved %v", got)
	}
	// Opening the app again shows what was saved.
	b := newApp(load(path), path, fixed)
	tb := ui.NewTester(b.view, 480, 520)
	if !tb.HasText("交报告") {
		t.Fatalf("texts %q after reopening", tb.Texts())
	}
	if err := tb.Click("删除 交报告"); err != nil {
		t.Fatal(err)
	}
	if tb.HasText("交报告") || len(load(path)) != 0 {
		t.Fatalf("texts %q, saved %v after removing", tb.Texts(), load(path))
	}
	if u := tt.Untracked(); len(u) > 0 {
		t.Errorf("signals read once, outside any binding, at %v", u)
	}
}

// With SHOTS set, writes pictures of the window as the tester draws it.
func TestShots(t *testing.T) {
	dir := os.Getenv("SHOTS")
	if dir == "" {
		t.Skip("SHOTS not set")
	}
	a := newApp([]day{
		{1, "交报告", today.AddDate(0, 0, 5)},
		{2, "妈妈生日", today.AddDate(0, 0, 16)},
		{3, "房租", today.AddDate(0, 0, 23)},
	}, "", fixed)
	// Just tall enough for the three rows: the real window is 480×520.
	tt := ui.NewTester(a.view, 480, 330)
	tt.SetScale(2)
	tt.Frame()
	f, err := os.Create(filepath.Join(dir, "days.png"))
	if err != nil {
		t.Fatal(err)
	}
	defer f.Close()
	if err := png.Encode(f, tt.Image()); err != nil {
		t.Fatal(err)
	}
}
