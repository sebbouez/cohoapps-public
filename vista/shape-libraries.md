---
iacontent: true
appliesTo:
  - Vista 26.10 and later
---

# Shape libraries

Shape libraries are collections of ready-to-use shapes (icons, symbols, stencils...) that you can add to Vista.  
Once installed, each library appears as a new category in the shapes panel, so you can drag its shapes into your diagrams like any built-in shape.

The **Shape libraries manager** lets you browse the libraries published online, install them in one click, keep them up to date and remove the ones you no longer need.

## How it works: repositories

Vista does not download shape libraries from arbitrary places: it retrieves them from **repositories**.  
A repository is a web address that publishes a list of shape libraries. The manager only shows the libraries of the repositories you have declared in **Application settings**.

### The official repository

The official Vista repository is available at the following address:

```text
https://sebbouez.github.io/vista-public/
```

### Add a repository

1. Select the **File > Application settings** menu.
2. Go to the **Repositories** section.
3. Select **Add**, then enter the address of the repository (for example the official repository above).
4. Validate to save your settings.

To stop using a repository, select it in the list and select **Remove**. Libraries you have already installed from that repository are kept.

> [!WARNING]
> Only add repositories you trust. Adding untrusted sources can expose your computer to risks.  
> For security reasons, only secure addresses starting with `https://` are supported.

## Open the Shape libraries manager

Select the **Tools > Manage additional items…** menu. The **Additional items** window opens.

![libraries.png](/images/vista/libraries.png)

The window is organized as follows:

* At the top, the **Repository** list shows the repository you are browsing. The official repository is always available and is marked **(official)**; the repositories you added in **Application settings** appear below it.
* On the left:
  * **Installed** lists the libraries currently installed on your computer.
  * **Shape libraries** lists the libraries published in the selected repository.
* On the right, the list of libraries, with a **Search** box to filter them by name.

For each library, you can see its name, a short description, the number of shapes it contains, its version and its download size.  
A library that is already installed and up to date is marked **Installed**.

> [!TIP]
> Some libraries display a **Source** link. Select it to open the web page of the library, where you can find the origin of the shapes and their terms of use.

## Install shape libraries

1. In the **Repository** list, select the repository you want to browse.
2. Select **Shape libraries** on the left.  
   The list of available libraries is loaded automatically.
3. Check the box next to each library you want to install.  
   To pick all the libraries shown in the list at once, check **Select all**.
4. Select **Install**. The button shows how many libraries will be installed, for example **Install (3)**.

The libraries are downloaded one after the other, and a progress bar shows the download of each one.  
As soon as a library is installed, a notification confirms it and the library is available in the shapes panel. No restart is needed.

If some libraries could not be installed, a message lists them with the reason at the end.

## Update a shape library

When a newer version of an installed library is published in the repository, the library is marked **Update available**, and both versions are shown, for example *Version 1.2 (installed: 1.0)*.

To update it, check the library and select **Install**: the new version automatically replaces the previous one.  
You can update several libraries at once by checking them all.

To check for new libraries or new versions, select **Refresh**.

## Remove shape libraries

1. Select **Installed** on the left.
2. Check the box next to each library you want to remove.
3. Select **Uninstall**, then confirm.

The libraries are removed from your computer and disappear from the shapes panel.

> [!NOTE]
> Removing a library cannot be undone, but you can install it again at any time from the repository.  
> Diagrams that already use shapes from a removed library are not affected.

> [!TIP]
> In the **Installed** view, a library marked *Not published in this repository* is not offered by the repository currently selected. It may come from another repository: select it in the **Repository** list to see its updates.
